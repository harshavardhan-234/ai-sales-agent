import mongoose, { Schema, Document, Model } from "mongoose";

export type ApprovalStatus = "pending" | "approved" | "rejected" | "sent" | "failed";

export interface IApproval extends Document {
  userId: mongoose.Types.ObjectId;
  leadId?: mongoose.Types.ObjectId;
  brandId?: mongoose.Types.ObjectId;
  emailId?: mongoose.Types.ObjectId;
  recipientEmail: string;
  recipientName?: string;
  brandName?: string;
  subject: string;
  proposedBody: string;
  editedBody?: string;
  status: ApprovalStatus;
  reviewedBy?: mongoose.Types.ObjectId;
  reviewedAt?: Date;
  sentAt?: Date;
  gmailMessageId?: string;
  rejectionReason?: string;
  agentContext?: {
    agentName: string;
    model: string;
    reasoning?: string;
    actionType: "collaboration_reply" | "outbound_pitch" | "follow_up" | "negotiation_counter";
  };
  createdAt: Date;
  updatedAt: Date;
}

const ApprovalSchema = new Schema<IApproval>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    leadId: { type: Schema.Types.ObjectId, ref: "Lead", index: true },
    brandId: { type: Schema.Types.ObjectId, ref: "Brand", index: true },
    emailId: { type: Schema.Types.ObjectId, ref: "Email" },
    recipientEmail: { type: String, required: true, lowercase: true, trim: true },
    recipientName: { type: String },
    brandName: { type: String },
    subject: { type: String, required: true },
    proposedBody: { type: String, required: true },
    editedBody: { type: String },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "sent", "failed"],
      default: "pending",
      index: true,
    },
    reviewedBy: { type: Schema.Types.ObjectId, ref: "User" },
    reviewedAt: { type: Date },
    sentAt: { type: Date },
    gmailMessageId: { type: String },
    rejectionReason: { type: String },
    agentContext: {
      agentName: { type: String, default: "OutreachAgent" },
      model: { type: String },
      reasoning: { type: String },
      actionType: {
        type: String,
        enum: ["collaboration_reply", "outbound_pitch", "follow_up", "negotiation_counter"],
        default: "collaboration_reply",
      },
    },
  },
  { timestamps: true }
);

ApprovalSchema.index({ userId: 1, status: 1 });

export const Approval: Model<IApproval> =
  mongoose.models.Approval || mongoose.model<IApproval>("Approval", ApprovalSchema);
export default Approval;
