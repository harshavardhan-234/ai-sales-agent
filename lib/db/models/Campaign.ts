import mongoose, { Schema, Document, Model } from "mongoose";

export interface ICampaign extends Document {
  userId: mongoose.Types.ObjectId;
  name: string;
  description?: string;
  status: "draft" | "active" | "paused" | "completed";
  targetNiche?: string;
  metrics: {
    totalLeads: number;
    sent: number;
    replies: number;
    dealsClosed: number;
    totalRevenue: number;
    conversionRate: number;
  };
  startDate?: Date;
  endDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const CampaignSchema = new Schema<ICampaign>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    name: { type: String, required: true, trim: true },
    description: { type: String },
    status: {
      type: String,
      enum: ["draft", "active", "paused", "completed"],
      default: "draft",
      index: true,
    },
    targetNiche: { type: String },
    metrics: {
      totalLeads: { type: Number, default: 0 },
      sent: { type: Number, default: 0 },
      replies: { type: Number, default: 0 },
      dealsClosed: { type: Number, default: 0 },
      totalRevenue: { type: Number, default: 0 },
      conversionRate: { type: Number, default: 0 },
    },
    startDate: { type: Date },
    endDate: { type: Date },
  },
  { timestamps: true }
);

CampaignSchema.index({ userId: 1, status: 1 });

export const Campaign: Model<ICampaign> =
  mongoose.models.Campaign || mongoose.model<ICampaign>("Campaign", CampaignSchema);
export default Campaign;
