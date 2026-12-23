import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db/mongodb";
import { User, GmailAccount } from "@/lib/db/models";
import { fetchRecentInboundEmails } from "@/lib/services/gmail.service";
import { processInboundEmailAutomation } from "@/lib/services/automation.service";
import { logger } from "@/lib/logger";

export async function POST() {
  try {
    await connectToDatabase();

    const user = await User.findOne({ role: "creator" });
    if (!user) {
      return NextResponse.json({ success: false, error: "Creator user not found" }, { status: 404 });
    }

    const gmailAccount = await GmailAccount.findOne({ userId: user._id, status: "connected" });
    if (!gmailAccount) {
      return NextResponse.json({
        success: false,
        connected: false,
        message: "No connected Gmail account found. Connect Gmail in Settings or run a simulated deal from the dashboard.",
      });
    }

    const emails = await fetchRecentInboundEmails(user._id.toString(), 5);
    const processedResults = [];

    for (const em of emails) {
      try {
        const result = await processInboundEmailAutomation({
          userId: user._id.toString(),
          gmailMessageId: em.messageId,
          threadId: em.threadId,
          subject: em.subject,
          bodyText: em.bodyText,
          sender: em.from,
        });
        processedResults.push(result);
      } catch (procErr) {
        logger.warn({ procErr, msgId: em.messageId }, "Error processing individual synced email");
      }
    }

    gmailAccount.lastSyncAt = new Date();
    await gmailAccount.save();

    return NextResponse.json({
      success: true,
      connected: true,
      syncedCount: emails.length,
      processed: processedResults,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Sync error";
    logger.error({ error }, "Error syncing Gmail messages");
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
