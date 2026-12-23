import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/db/mongodb";
import { Approval, Lead } from "@/lib/db/models";
import { sendEmailMessage } from "@/lib/services/gmail.service";
import { logger } from "@/lib/logger";

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectToDatabase();
    const { id } = params;
    const body = await req.json();
    const { action, editedBody } = body; // action: "approve" | "reject" | "edit"

    const approval = await Approval.findById(id);
    if (!approval) {
      return NextResponse.json({ success: false, error: "Approval not found" }, { status: 404 });
    }

    if (action === "reject") {
      approval.status = "rejected";
      approval.reviewedAt = new Date();
      await approval.save();

      if (approval.leadId) {
        await Lead.findByIdAndUpdate(approval.leadId, { status: "lost" });
      }

      return NextResponse.json({ success: true, message: "Proposal rejected" });
    }

    if (action === "approve") {
      const textToSend = editedBody || approval.editedBody || approval.proposedBody;
      approval.editedBody = editedBody;
      approval.status = "approved";
      approval.reviewedAt = new Date();
      approval.sentAt = new Date();

      // Check if user has active Gmail connection to really send it
      let sentViaGmail = false;
      try {
        await sendEmailMessage(approval.userId.toString(), {
          to: approval.recipientEmail,
          subject: approval.subject,
          bodyText: textToSend,
        });
        approval.status = "sent";
        sentViaGmail = true;
      } catch (sendErr) {
        // If no real Gmail connected, mark as approved (offline mode)
        logger.info(
          { approvalId: approval._id },
          "Gmail not connected; proposal approved and stored in CRM without live SMTP transmission"
        );
      }

      await approval.save();

      if (approval.leadId) {
        await Lead.findByIdAndUpdate(approval.leadId, {
          status: "contacted",
          lastContactedAt: new Date(),
        });
      }

      return NextResponse.json({
        success: true,
        sentViaGmail,
        message: sentViaGmail
          ? "Proposal approved and successfully transmitted via Gmail API!"
          : "Proposal approved! Stored in pipeline (connect Gmail to enable live dispatch).",
      });
    }

    return NextResponse.json({ success: false, error: "Invalid action" }, { status: 400 });
  } catch (error) {
    logger.error({ error }, "Error updating approval action");
    return NextResponse.json(
      { success: false, error: "Failed to process approval action" },
      { status: 500 }
    );
  }
}
