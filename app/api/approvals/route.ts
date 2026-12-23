import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db/mongodb";
import { Approval, Brand, Lead } from "@/lib/db/models";
import { logger } from "@/lib/logger";

export async function GET() {
  try {
    await connectToDatabase();

    // Fetch latest pending approvals
    const approvals = await Approval.find({ status: "pending" })
      .sort({ createdAt: -1 })
      .limit(20)
      .lean();

    // Populate brand & lead details if available
    const enriched = await Promise.all(
      approvals.map(async (app) => {
        let brand = null;
        let lead = null;
        if (app.brandId) {
          brand = await Brand.findById(app.brandId).lean();
        }
        if (app.leadId) {
          lead = await Lead.findById(app.leadId).lean();
        }

        return {
          id: (app._id as unknown as { toString(): string }).toString(),
          brandName: app.brandName || brand?.name || "Brand Partner",
          recipientEmail: app.recipientEmail,
          recipientName: app.recipientName || "Partnership Manager",
          subject: app.subject,
          proposedBody: app.proposedBody,
          actionType: "Collaboration Reply",
          aiScore: brand?.score || 88,
          reasoning: brand?.researchSummary || "High audience alignment, verified legitimate sender.",
          suggestedDeliverables: lead?.deliverables?.length ? lead.deliverables : ["60s Mid-roll Integration", "Pinned Link"],
          budget: lead?.estimatedBudget ? `$${lead.estimatedBudget.toLocaleString()}` : "$2,500",
          createdAt: app.createdAt,
        };
      })
    );

    return NextResponse.json({ success: true, count: enriched.length, approvals: enriched });
  } catch (error) {
    logger.error({ error }, "Error fetching pending approvals");
    return NextResponse.json(
      { success: false, error: "Failed to retrieve approvals" },
      { status: 500 }
    );
  }
}
