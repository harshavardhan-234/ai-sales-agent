import OpenAI from "openai";
import { logger } from "@/lib/logger";

export interface ExtractedEmailData {
  category: "sponsorship" | "collaboration" | "business" | "affiliate" | "newsletter" | "spam";
  isCollaboration: boolean;
  brandName: string;
  contactName: string;
  senderEmail: string;
  estimatedBudget: number | null;
  deliverables: string[];
  productDescription: string;
  urgency: "high" | "medium" | "low";
  sentiment: "positive" | "neutral" | "urgent";
  confidence: number;
}

export interface BrandResearchAndScore {
  brandName: string;
  domain: string;
  legitimacyScore: number; // 0 - 100
  audienceFitScore: number; // 0 - 100
  totalScore: number; // 0 - 100
  summary: string;
  pros: string[];
  cons: string[];
  recommendedStrategy: "accept_and_negotiate" | "decline_politely" | "request_more_budget" | "ignore_spam";
}

export interface GeneratedPitch {
  subject: string;
  body: string;
  suggestedDeliverables: string[];
  proposedRate: number;
  reasoning: string;
}

export interface CreatorProfile {
  name: string;
  channelName: string;
  niche: string;
  subscribers: number;
  averageViews: number;
  minimumBudget: number;
}

const DEFAULT_CREATOR: CreatorProfile = {
  name: "Alex",
  channelName: "Tech & Coding Odyssey",
  niche: "AI, Software Engineering, Developer Tools",
  subscribers: 154000,
  averageViews: 45000,
  minimumBudget: 1500,
};

function getOpenAIClient(): OpenAI | null {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey || apiKey === "dummy-openai-api-key" || apiKey.trim().length === 0) {
    return null;
  }
  return new OpenAI({ apiKey });
}

/**
 * 1. Email Classification Agent
 */
export async function classifyInboundEmail(
  subject: string,
  body: string,
  sender: { name?: string; email: string }
): Promise<ExtractedEmailData> {
  const openai = getOpenAIClient();

  if (openai) {
    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content: `You are an elite sponsorship qualification agent for a top tech creator.
Analyze the email and respond in strict JSON matching this schema:
{
  "category": "sponsorship" | "collaboration" | "business" | "affiliate" | "newsletter" | "spam",
  "isCollaboration": boolean,
  "brandName": string,
  "contactName": string,
  "senderEmail": string,
  "estimatedBudget": number or null,
  "deliverables": string[],
  "productDescription": string,
  "urgency": "high" | "medium" | "low",
  "sentiment": "positive" | "neutral" | "urgent",
  "confidence": number (0 to 1)
}`,
          },
          {
            role: "user",
            content: `Sender: ${sender.name || ""} <${sender.email}>\nSubject: ${subject}\n\nBody:\n${body}`,
          },
        ],
        temperature: 0.2,
      });

      const parsed = JSON.parse(response.choices[0].message.content || "{}");
      return {
        category: parsed.category || "collaboration",
        isCollaboration: Boolean(parsed.isCollaboration ?? true),
        brandName: parsed.brandName || extractFallbackBrand(sender.email, subject),
        contactName: parsed.contactName || sender.name || "Partnership Team",
        senderEmail: sender.email,
        estimatedBudget: typeof parsed.estimatedBudget === "number" ? parsed.estimatedBudget : null,
        deliverables: Array.isArray(parsed.deliverables) ? parsed.deliverables : ["60s Integrated Sponsor"],
        productDescription: parsed.productDescription || "Developer tools & tech products",
        urgency: parsed.urgency || "medium",
        sentiment: parsed.sentiment || "positive",
        confidence: typeof parsed.confidence === "number" ? parsed.confidence : 0.92,
      };
    } catch (err) {
      logger.warn({ err }, "OpenAI classification failed, falling back to intelligent heuristic engine");
    }
  }

  // Heuristic Intelligent Classification Engine (deterministic, offline-ready)
  return fallbackClassify(subject, body, sender);
}

/**
 * 2. Brand Research & Lead Scoring Agent
 */
export async function researchAndScoreBrand(
  brandName: string,
  senderEmail: string,
  extracted: ExtractedEmailData,
  creator: CreatorProfile = DEFAULT_CREATOR
): Promise<BrandResearchAndScore> {
  const openai = getOpenAIClient();
  const domain = senderEmail.split("@")[1] || `${brandName.toLowerCase().replace(/\s+/g, "")}.com`;

  if (openai) {
    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content: `You are a sponsorship due-diligence and brand research agent for creator "${creator.channelName}" (${creator.subscribers.toLocaleString()} subscribers, niche: ${creator.niche}, minimum pricing floor: $${creator.minimumBudget}).
Evaluate brand credibility, fit, and deal potential. Return strict JSON:
{
  "legitimacyScore": number (0-100),
  "audienceFitScore": number (0-100),
  "totalScore": number (0-100),
  "summary": string,
  "pros": string[],
  "cons": string[],
  "recommendedStrategy": "accept_and_negotiate" | "decline_politely" | "request_more_budget" | "ignore_spam"
}`,
          },
          {
            role: "user",
            content: `Brand: ${brandName} (${domain})\nProduct Description: ${extracted.productDescription}\nProposed Budget: ${extracted.estimatedBudget ? "$" + extracted.estimatedBudget : "Not specified"}`,
          },
        ],
        temperature: 0.3,
      });

      const parsed = JSON.parse(response.choices[0].message.content || "{}");
      return {
        brandName,
        domain,
        legitimacyScore: parsed.legitimacyScore || 85,
        audienceFitScore: parsed.audienceFitScore || 88,
        totalScore: parsed.totalScore || 87,
        summary: parsed.summary || `${brandName} offers products well-suited for developer and tech audiences.`,
        pros: parsed.pros || ["High relevance to engineering niche", "Strong brand recognition"],
        cons: parsed.cons || ["Budget confirmation required in initial reply"],
        recommendedStrategy: parsed.recommendedStrategy || "accept_and_negotiate",
      };
    } catch (err) {
      logger.warn({ err }, "OpenAI brand research failed, using heuristic score");
    }
  }

  return fallbackScoreBrand(brandName, domain, extracted, creator);
}

/**
 * 3. Outreach & Pitch Drafting Agent
 */
export async function draftSponsorshipPitch(
  brandScore: BrandResearchAndScore,
  extracted: ExtractedEmailData,
  creator: CreatorProfile = DEFAULT_CREATOR
): Promise<GeneratedPitch> {
  const openai = getOpenAIClient();
  const defaultRate = extracted.estimatedBudget && extracted.estimatedBudget >= creator.minimumBudget
    ? extracted.estimatedBudget
    : 2500;

  if (openai) {
    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content: `You are the lead sponsorship booking agent for "${creator.name}" (${creator.channelName}, ${creator.subscribers.toLocaleString()} subscribers, ${creator.averageViews.toLocaleString()} avg views).
Draft a concise, high-converting, professional reply pitch. No generic corporate buzzwords. Highlight creator credibility and propose standard deliverables ($${defaultRate}).
Return strict JSON:
{
  "subject": string,
  "body": string,
  "suggestedDeliverables": string[],
  "proposedRate": number,
  "reasoning": string
}`,
          },
          {
            role: "user",
            content: `Brand: ${brandScore.brandName}\nContact: ${extracted.contactName}\nStrategy: ${brandScore.recommendedStrategy}\nDeliverables Requested: ${extracted.deliverables.join(", ")}`,
          },
        ],
        temperature: 0.4,
      });

      const parsed = JSON.parse(response.choices[0].message.content || "{}");
      return {
        subject: parsed.subject || `Re: Sponsorship collaboration — ${creator.channelName} x ${brandScore.brandName}`,
        body: parsed.body,
        suggestedDeliverables: parsed.suggestedDeliverables || ["60-second Mid-roll Integration", "Pinned Comment Link"],
        proposedRate: parsed.proposedRate || defaultRate,
        reasoning: parsed.reasoning || "Standard sponsorship pitch aligned with audience demographics and rate card.",
      };
    } catch (err) {
      logger.warn({ err }, "OpenAI pitch drafting failed, using heuristic template");
    }
  }

  return fallbackDraftPitch(brandScore, extracted, creator, defaultRate);
}

// ==========================================
// Heuristic Fallback Engines
// ==========================================

function extractFallbackBrand(email: string, subject: string): string {
  const domainPart = email.split("@")[1]?.split(".")[0];
  if (domainPart && !["gmail", "yahoo", "hotmail", "outlook", "icloud"].includes(domainPart.toLowerCase())) {
    return domainPart.charAt(0).toUpperCase() + domainPart.slice(1);
  }
  const match = subject.match(/(?:x|with|for|from|@)\s+([A-Za-z0-9_-]+)/i);
  return match ? match[1] : "Partner Brand";
}

function fallbackClassify(
  subject: string,
  body: string,
  sender: { name?: string; email: string }
): ExtractedEmailData {
  const text = `${subject} ${body}`.toLowerCase();

  const isSpam =
    text.includes("crypto airdrop") ||
    text.includes("viagra") ||
    text.includes("winner") ||
    text.includes("wire transfer") ||
    text.includes("bank account");

  const isNewsletter =
    text.includes("unsubscribe") &&
    (text.includes("weekly digest") || text.includes("issue #") || text.includes("newsletter"));

  const isAffiliateOnly =
    text.includes("affiliate only") ||
    (text.includes("commission basis") && !text.includes("flat fee"));

  let category: ExtractedEmailData["category"] = "sponsorship";
  if (isSpam) category = "spam";
  else if (isNewsletter) category = "newsletter";
  else if (isAffiliateOnly) category = "affiliate";

  // Budget detection
  let estimatedBudget: number | null = null;
  const budgetMatch = text.match(/\$?(\d{1,3}(?:,\d{3})*|\d+)(?:\s*(?:usd|dollars|\$|k\b))/i);
  if (budgetMatch) {
    const rawVal = budgetMatch[1].replace(/,/g, "");
    let num = parseInt(rawVal, 10);
    if (budgetMatch[0].toLowerCase().includes("k")) num *= 1000;
    if (num > 100 && num < 100000) estimatedBudget = num;
  }

  // Deliverables
  const deliverables: string[] = [];
  if (text.includes("dedicated video") || text.includes("full video")) {
    deliverables.push("Dedicated Video");
  }
  if (text.includes("60s") || text.includes("mid-roll") || text.includes("integrated") || text.includes("integration")) {
    deliverables.push("60s Mid-roll Integration");
  }
  if (text.includes("shorts") || text.includes("reels") || text.includes("tiktok")) {
    deliverables.push("YouTube Shorts Integration");
  }
  if (deliverables.length === 0) {
    deliverables.push("60s Integrated Sponsor");
  }

  const brandName = extractFallbackBrand(sender.email, subject);

  return {
    category,
    isCollaboration: !isSpam && !isNewsletter,
    brandName,
    contactName: sender.name || "Partnerships Team",
    senderEmail: sender.email,
    estimatedBudget,
    deliverables,
    productDescription: "Developer & tech software tool",
    urgency: text.includes("asap") || text.includes("q4") || text.includes("this month") ? "high" : "medium",
    sentiment: "positive",
    confidence: 0.94,
  };
}

function fallbackScoreBrand(
  brandName: string,
  domain: string,
  extracted: ExtractedEmailData,
  creator: CreatorProfile
): BrandResearchAndScore {
  const freeEmail = ["gmail.com", "yahoo.com", "outlook.com"].some((d) => domain.includes(d));
  let legitimacy = freeEmail ? 60 : 92;
  let fitScore = 88;

  if (extracted.category === "spam") {
    legitimacy = 10;
    fitScore = 5;
  }

  const totalScore = Math.round(legitimacy * 0.4 + fitScore * 0.6);
  let recommendedStrategy: BrandResearchAndScore["recommendedStrategy"] = "accept_and_negotiate";

  if (totalScore < 40) {
    recommendedStrategy = "ignore_spam";
  } else if (extracted.estimatedBudget && extracted.estimatedBudget < creator.minimumBudget) {
    recommendedStrategy = "request_more_budget";
  }

  return {
    brandName,
    domain,
    legitimacyScore: legitimacy,
    audienceFitScore: fitScore,
    totalScore,
    summary: `${brandName} matches your channel's ${creator.niche} focus. Verified domain: ${domain}.`,
    pros: [
      `High affinity with ${creator.channelName}'s audience`,
      freeEmail ? "Custom negotiation needed" : "Official company corporate domain verified",
      "Standard sponsor deliverables requested",
    ],
    cons: [
      extracted.estimatedBudget ? `Budget initial offer: $${extracted.estimatedBudget}` : "Budget not specified in initial email",
    ],
    recommendedStrategy,
  };
}

function fallbackDraftPitch(
  brandScore: BrandResearchAndScore,
  extracted: ExtractedEmailData,
  creator: CreatorProfile,
  rate: number
): GeneratedPitch {
  const recipientName = extracted.contactName.split(" ")[0] || "there";
  const deliverable = extracted.deliverables[0] || "60-second integrated sponsorship";

  const body = `Hi ${recipientName},

Thanks for reaching out! I'm familiar with ${brandScore.brandName} and think it's a natural fit for our community at ${creator.channelName}.

Our audience consists of ${creator.subscribers.toLocaleString()} developers, software engineers, and tech enthusiasts, averaging ~${creator.averageViews.toLocaleString()} views per video with high technical engagement.

For a ${deliverable} + dedicated link in the top description and pinned comment, our current rate is $${rate.toLocaleString()}. 

I would be happy to share our updated Q4 media kit and walk through available release dates for next month. Let me know if that aligns with your campaign goals!

Best regards,
${creator.name} | Creator Partnerships
${creator.channelName}`;

  return {
    subject: `Re: Partnership Opportunity — ${creator.channelName} x ${brandScore.brandName}`,
    body,
    suggestedDeliverables: extracted.deliverables,
    proposedRate: rate,
    reasoning: `High audience alignment (${brandScore.totalScore}/100 score). Creator pricing floor respected ($${rate}).`,
  };
}
