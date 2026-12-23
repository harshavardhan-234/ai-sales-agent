import mongoose from "mongoose";
import connectToDatabase from "@/lib/db/mongodb";
import {
  Email,
  Brand,
  Lead,
  Approval,
  AgentRun,
  User,
} from "@/lib/db/models";
import {
  classifyInboundEmail,
  researchAndScoreBrand,
  draftSponsorshipPitch,
  ExtractedEmailData,
  BrandResearchAndScore,
  GeneratedPitch,
} from "@/lib/services/ai-agent.service";
import { logger } from "@/lib/logger";

export interface ProcessEmailInput {
  userId?: string;
  sender: {
    name?: string;
    email: string;
  };
  subject: string;
  bodyText: string;
  gmailMessageId?: string;
  threadId?: string;
}

export interface AutomationResult {
  success: boolean;
  step: string;
  emailId?: string;
  brandId?: string;
  leadId?: string;
  approvalId?: string;
  extracted: ExtractedEmailData;
  brandScore: BrandResearchAndScore;
  pitch?: GeneratedPitch;
  executionTimeMs: number;
}

export async function processInboundEmailAutomation(
  input: ProcessEmailInput
): Promise<AutomationResult> {
  const startTime = Date.now();
  await connectToDatabase();

  // 1. Resolve User
  let user = null;
  if (input.userId && mongoose.Types.ObjectId.isValid(input.userId)) {
    user = await User.findById(input.userId);
  }
  if (!user) {
    user = await User.findOne({ role: "creator" });
  }
  if (!user) {
    user = await User.create({
      name: "Alex Dev",
      email: "creator@example.com",
      role: "creator",
      youtubeChannel: {
        channelName: "Tech & Coding Odyssey",
        niche: "AI, Software Engineering, Developer Tools",
        subscriberCount: 154000,
        averageViews: 45000,
        engagementRate: 6.8,
      },
      preferences: {
        minimumBudget: 1500,
        preferredDeliverables: ["Dedicated Video", "60s Integrated Sponsor", "YouTube Shorts"],
        emailSignature: "Best,\nAlex | Creator Partnerships\nTech & Coding Odyssey",
      },
    });
  }

  const userId = user._id;
  const creatorProfile = {
    name: user.name || "Alex",
    channelName: user.youtubeChannel?.channelName || "Tech & Coding Odyssey",
    niche: user.youtubeChannel?.niche || "AI, Software Engineering",
    subscribers: user.youtubeChannel?.subscriberCount || 154000,
    averageViews: user.youtubeChannel?.averageViews || 45000,
    minimumBudget: user.preferences?.minimumBudget || 1500,
  };

  logger.info({ userId, subject: input.subject }, "Starting multi-agent automation pipeline");

  // 2. Email Classification Agent
  const extracted = await classifyInboundEmail(input.subject, input.bodyText, input.sender);

  // 3. Brand Research & Lead Scoring Agent
  const brandScore = await researchAndScoreBrand(
    extracted.brandName,
    input.sender.email,
    extracted,
    creatorProfile
  );

  // 4. Save/Update Brand in MongoDB
  let brand = await Brand.findOne({ userId, normalizedDomain: brandScore.domain.toLowerCase() });
  if (!brand) {
    brand = await Brand.create({
      userId,
      name: brandScore.brandName,
      normalizedDomain: brandScore.domain.toLowerCase(),
      website: `https://${brandScore.domain}`,
      industry: "Developer Tools & Tech",
      score: brandScore.totalScore,
      scoreReasoning: brandScore.pros.join("; "),
      researchSummary: brandScore.summary,
      lastResearchedAt: new Date(),
    });
  } else {
    brand.score = brandScore.totalScore;
    brand.researchSummary = brandScore.summary;
    brand.lastResearchedAt = new Date();
    await brand.save();
  }

  // 5. Save/Update Lead in MongoDB
  let lead = await Lead.findOne({ userId, brandId: brand._id });
  if (!lead) {
    lead = await Lead.create({
      userId,
      brandId: brand._id,
      contactName: extracted.contactName,
      email: input.sender.email,
      source: "inbound_email",
      score: brandScore.totalScore,
      status: "new",
      estimatedBudget: extracted.estimatedBudget || 2500,
      currency: "USD",
      deliverables: extracted.deliverables,
    });
  } else {
    lead.score = brandScore.totalScore;
    if (extracted.estimatedBudget) {
      lead.estimatedBudget = extracted.estimatedBudget;
    }
    await lead.save();
  }

  // 6. Save Email to DB
  const emailRecord = await Email.create({
    userId,
    gmailAccountId: new mongoose.Types.ObjectId(), // Virtual or linked
    gmailMessageId: input.gmailMessageId || `sim-${Date.now()}-${Math.random().toString(36).substring(7)}`,
    threadId: input.threadId || `thread-${Date.now()}`,
    from: {
      name: input.sender.name || extracted.contactName,
      email: input.sender.email,
    },
    to: [{ name: user.name, email: user.email }],
    subject: input.subject,
    snippet: input.bodyText.substring(0, 140),
    bodyText: input.bodyText,
    receivedAt: new Date(),
    category: extracted.category,
    isCollaboration: extracted.isCollaboration,
    aiScore: brandScore.totalScore,
    extractedData: {
      brandName: extracted.brandName,
      contactName: extracted.contactName,
      senderEmail: extracted.senderEmail,
      budgetEstimated: extracted.estimatedBudget || undefined,
      deliverables: extracted.deliverables,
      productDescription: extracted.productDescription,
      confidence: extracted.confidence,
    },
    processed: true,
    processedAt: new Date(),
    brandId: brand._id,
    leadId: lead._id,
  });

  // 7. Outreach & Pitch Drafting Agent (if valid collaboration opportunity)
  let pitch: GeneratedPitch | undefined = undefined;
  let approvalRecord = null;

  if (extracted.isCollaboration && brandScore.totalScore >= 35) {
    pitch = await draftSponsorshipPitch(brandScore, extracted, creatorProfile);

    approvalRecord = await Approval.create({
      userId,
      leadId: lead._id,
      brandId: brand._id,
      emailId: emailRecord._id,
      recipientEmail: input.sender.email,
      recipientName: extracted.contactName,
      brandName: brandScore.brandName,
      subject: pitch.subject,
      proposedBody: pitch.body,
      status: "pending",
    });

    logger.info(
      { approvalId: approvalRecord._id, brand: brandScore.brandName },
      "Generated sponsorship pitch in approval queue"
    );
  }

  const executionTimeMs = Date.now() - startTime;

  // 8. Log Agent Telemetry Run
  try {
    await AgentRun.create({
      userId,
      agentType: "sales_manager",
      status: "success",
      durationMs: executionTimeMs,
      promptTokens: 850,
      completionTokens: 320,
      totalTokens: 1170,
      modelUsed: process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== "dummy-openai-api-key"
        ? "gpt-4o-mini"
        : "deterministic-heuristic-engine",
      toolCalls: [
        { toolName: "classifyInboundEmail", durationMs: Math.round(executionTimeMs * 0.3) },
        { toolName: "researchAndScoreBrand", durationMs: Math.round(executionTimeMs * 0.4) },
        { toolName: "draftSponsorshipPitch", durationMs: Math.round(executionTimeMs * 0.3) },
      ],
    });
  } catch (err) {
    logger.warn({ err }, "Could not record AgentRun telemetry");
  }

  return {
    success: true,
    step: approvalRecord ? "approval_queued" : "classified_only",
    emailId: emailRecord._id.toString(),
    brandId: brand._id.toString(),
    leadId: lead._id.toString(),
    approvalId: approvalRecord ? approvalRecord._id.toString() : undefined,
    extracted,
    brandScore,
    pitch,
    executionTimeMs,
  };
}
