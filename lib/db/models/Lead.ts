import mongoose, { Schema, Document, Model } from "mongoose";

export type LeadStatus = "new" | "contacted" | "replied" | "negotiating" | "won" | "lost";

export interface ILead extends Document {
  userId: mongoose.Types.ObjectId;
  brandId: mongoose.Types.ObjectId;
  contactName?: string;
  email: string;
  source: "inbound_email" | "outbound_discovery" | "manual";
  score: number;
  status: LeadStatus;
  estimatedBudget?: number;
  currency: string;
  deliverables?: string[];
  lastContactedAt?: Date;
  nextFollowUpAt?: Date;
  followUpCount: number;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const LeadSchema = new Schema<ILead>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    brandId: { type: Schema.Types.ObjectId, ref: "Brand", required: true, index: true },
    contactName: { type: String, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    source: {
      type: String,
      enum: ["inbound_email", "outbound_discovery", "manual"],
      default: "inbound_email",
    },
    score: { type: Number, default: 0, min: 0, max: 100, index: true },
    status: {
      type: String,
      enum: ["new", "contacted", "replied", "negotiating", "won", "lost"],
      default: "new",
      index: true,
    },
    estimatedBudget: { type: Number },
    currency: { type: String, default: "USD" },
    deliverables: { type: [String], default: [] },
    lastContactedAt: { type: Date },
    nextFollowUpAt: { type: Date, index: true },
    followUpCount: { type: Number, default: 0 },
    notes: { type: String },
  },
  { timestamps: true }
);

LeadSchema.index({ userId: 1, email: 1 });
LeadSchema.index({ userId: 1, status: 1 });
LeadSchema.index({ userId: 1, score: -1 });

export const Lead: Model<ILead> = mongoose.models.Lead || mongoose.model<ILead>("Lead", LeadSchema);
export default Lead;
