import { google } from "googleapis";
import { encryptSecret, decryptSecret } from "@/lib/security/encryption";
import { GmailAccount } from "@/lib/db/models";
import { logger } from "@/lib/logger";
import mongoose from "mongoose";

const SCOPES = [
  "https://www.googleapis.com/auth/gmail.readonly",
  "https://www.googleapis.com/auth/gmail.send",
  "https://www.googleapis.com/auth/gmail.modify",
  "https://www.googleapis.com/auth/userinfo.email",
];

export function getOAuth2Client() {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const redirectUri = process.env.GOOGLE_REDIRECT_URI || "http://localhost:3000/api/gmail/callback";

  return new google.auth.OAuth2(clientId, clientSecret, redirectUri);
}

export function getGoogleAuthUrl(state?: string): string {
  const oauth2Client = getOAuth2Client();
  return oauth2Client.generateAuthUrl({
    access_type: "offline",
    prompt: "consent",
    scope: SCOPES,
    state: state || "",
  });
}

export async function handleOAuthCallback(code: string, userId: string) {
  const oauth2Client = getOAuth2Client();
  const { tokens } = await oauth2Client.getToken(code);
  oauth2Client.setCredentials(tokens);

  // Retrieve user email
  const oauth2 = google.oauth2({ version: "v2", auth: oauth2Client });
  const userInfo = await oauth2.userinfo.get();
  const email = userInfo.data.email;

  if (!email) {
    throw new Error("Could not retrieve email from Google userinfo");
  }

  const encryptedRefreshToken = tokens.refresh_token
    ? encryptSecret(tokens.refresh_token)
    : "";
  const encryptedAccessToken = tokens.access_token
    ? encryptSecret(tokens.access_token)
    : undefined;

  const expiryDate = tokens.expiry_date ? new Date(tokens.expiry_date) : undefined;

  const account = await GmailAccount.findOneAndUpdate(
    { userId: new mongoose.Types.ObjectId(userId), email },
    {
      userId: new mongoose.Types.ObjectId(userId),
      email,
      ...(encryptedRefreshToken && { encryptedRefreshToken }),
      ...(encryptedAccessToken && { encryptedAccessToken }),
      tokenExpiry: expiryDate,
      scopes: SCOPES,
      status: "connected",
      lastSyncAt: new Date(),
    },
    { upsert: true, new: true }
  );

  logger.info({ userId, email }, "Successfully connected Gmail account");
  return account;
}

export async function getAuthenticatedGmailClient(userId: string) {
  const account = await GmailAccount.findOne({
    userId: new mongoose.Types.ObjectId(userId),
    status: "connected",
  });

  if (!account || !account.encryptedRefreshToken) {
    throw new Error("No connected Gmail account found for user");
  }

  const refreshToken = decryptSecret(account.encryptedRefreshToken);
  const oauth2Client = getOAuth2Client();

  oauth2Client.setCredentials({
    refresh_token: refreshToken,
    access_token: account.encryptedAccessToken
      ? decryptSecret(account.encryptedAccessToken)
      : undefined,
  });

  // Listen for refreshed tokens to save updated access token
  oauth2Client.on("tokens", async (tokens) => {
    try {
      const updates: Record<string, unknown> = {};
      if (tokens.access_token) {
        updates.encryptedAccessToken = encryptSecret(tokens.access_token);
      }
      if (tokens.expiry_date) {
        updates.tokenExpiry = new Date(tokens.expiry_date);
      }
      if (tokens.refresh_token) {
        updates.encryptedRefreshToken = encryptSecret(tokens.refresh_token);
      }
      if (Object.keys(updates).length > 0) {
        await GmailAccount.findByIdAndUpdate(account._id, updates);
      }
    } catch (err) {
      logger.error({ err }, "Error updating refreshed tokens in GmailAccount");
    }
  });

  return google.gmail({ version: "v1", auth: oauth2Client });
}

export interface InboundEmailSummary {
  messageId: string;
  threadId: string;
  subject: string;
  from: { name?: string; email: string };
  to: string[];
  snippet: string;
  bodyText: string;
  receivedAt: Date;
}

export async function fetchRecentInboundEmails(
  userId: string,
  maxResults = 5
): Promise<InboundEmailSummary[]> {
  const gmail = await getAuthenticatedGmailClient(userId);

  const res = await gmail.users.messages.list({
    userId: "me",
    maxResults,
    q: "category:primary OR category:promotions newer_than:7d",
  });

  const messages = res.data.messages || [];
  const results: InboundEmailSummary[] = [];

  for (const msg of messages) {
    if (!msg.id) continue;
    try {
      const detail = await gmail.users.messages.get({
        userId: "me",
        id: msg.id,
        format: "full",
      });

      const headers = detail.data.payload?.headers || [];
      const getHeader = (name: string) =>
        headers.find((h) => h.name?.toLowerCase() === name.toLowerCase())?.value || "";

      const subject = getHeader("Subject") || "No Subject";
      const fromHeader = getHeader("From");
      const toHeader = getHeader("To");
      const dateHeader = getHeader("Date");

      let fromEmail = fromHeader;
      let fromName = "";
      const match = fromHeader.match(/^(.*?)\s*<(.+?)>$/);
      if (match) {
        fromName = match[1].replace(/["']/g, "").trim();
        fromEmail = match[2].trim();
      }

      let bodyText = detail.data.snippet || "";
      const parts = detail.data.payload?.parts;
      if (parts && parts.length > 0) {
        const textPart = parts.find((p) => p.mimeType === "text/plain");
        if (textPart?.body?.data) {
          bodyText = Buffer.from(textPart.body.data, "base64").toString("utf8");
        }
      }

      results.push({
        messageId: msg.id,
        threadId: detail.data.threadId || msg.id,
        subject,
        from: { name: fromName, email: fromEmail },
        to: toHeader ? [toHeader] : [],
        snippet: detail.data.snippet || "",
        bodyText,
        receivedAt: dateHeader ? new Date(dateHeader) : new Date(),
      });
    } catch (err) {
      logger.warn({ err, messageId: msg.id }, "Failed to fetch single Gmail message");
    }
  }

  return results;
}

export async function sendEmailMessage(
  userId: string,
  options: {
    to: string;
    subject: string;
    bodyText: string;
    threadId?: string;
    inReplyTo?: string;
  }
) {
  const gmail = await getAuthenticatedGmailClient(userId);

  const utf8Subject = `=?utf-8?B?${Buffer.from(options.subject).toString("base64")}?=`;
  const messageParts = [
    `To: ${options.to}`,
    "Content-Type: text/plain; charset=utf-8",
    "MIME-Version: 1.0",
    `Subject: ${utf8Subject}`,
  ];

  if (options.inReplyTo) {
    messageParts.push(`In-Reply-To: ${options.inReplyTo}`);
    messageParts.push(`References: ${options.inReplyTo}`);
  }

  messageParts.push("", options.bodyText);
  const rawMessage = messageParts.join("\r\n");

  const encodedMessage = Buffer.from(rawMessage)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

  const res = await gmail.users.messages.send({
    userId: "me",
    requestBody: {
      raw: encodedMessage,
      threadId: options.threadId,
    },
  });

  return res.data;
}
