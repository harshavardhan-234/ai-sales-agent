import mongoose, { Schema, Document, Model } from "mongoose";

export type FollowUpStatus = "scheduled" | "sent" | "cancelled" | "skipped";

export interface IFollowUp extends Document {
  userId: mongoose.Types.ObjectId;
  leadId: mongoose.Types.ObjectId;
  brandId: mongoose.Types.ObjectId;
  conversationId?: mongoose.Types.ObjectId;
  stepNumber: number; // e.g. 1, 2, 3
  scheduledFor: Date;
  status: FollowUpStatus;
  cancellationReason?: "brand_replied" | "deal_closed" | "opt_out" | "manual_cancel";
  draftSubject?: string;
  draftBody?: string;
  approvalId?: mongoose.Types.ObjectId;
  sentAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const FollowUpSchema = new Schema<IFollowUp>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    leadId: { type: Schema.Types.ObjectId, ref: "Lead", required: true, index: true },
    brandId: { type: Schema.Types.ObjectId, ref: "Brand", required: true, index: true },
    conversationId: { type: Schema.Types.ObjectId, ref: "Conversation" },
    stepNumber: { type: Number, required: true },
    scheduledFor: { type: Date, required: true, index: true },
    status: {
      type: String,
      enum: ["scheduled", "sent", "cancelled", "skipped"],
      default: "scheduled",
      index: true,
    },
    cancellationReason: {
      type: String,
      enum: ["brand_replied", "deal_closed", "opt_out", "manual_cancel"],
    },
    draftSubject: { type: String },
    draftBody: { type: String },
    approvalId: { type: Schema.Types.ObjectId, ref: "Approval" },
    sentAt: { type: Date },
  },
  { timestamps: true }
);

FollowUpSchema.index({ userId: 1, scheduledFor: 1, status: 1 });

export const FollowUp: Model<IFollowUp> =
  mongoose.models.FollowUp || mongoose.model<IFollowUp>("FollowUp", FollowUpSchema);
export default FollowUp;
