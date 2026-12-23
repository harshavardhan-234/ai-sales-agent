import mongoose, { Schema, Document, Model } from "mongoose";

export type DealStatus = "negotiating" | "contract_sent" | "won" | "lost";

export interface IDeal extends Document {
  userId: mongoose.Types.ObjectId;
  leadId: mongoose.Types.ObjectId;
  brandId: mongoose.Types.ObjectId;
  campaignId?: mongoose.Types.ObjectId;
  amount: number;
  currency: string;
  deliverables: string[];
  status: DealStatus;
  probability: number; // 0 to 100
  expectedRevenue: number;
  paymentTerms?: string;
  usageRights?: string;
  exclusivityClause?: string;
  notes?: string;
  closedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const DealSchema = new Schema<IDeal>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    leadId: { type: Schema.Types.ObjectId, ref: "Lead", required: true, index: true },
    brandId: { type: Schema.Types.ObjectId, ref: "Brand", required: true, index: true },
    campaignId: { type: Schema.Types.ObjectId, ref: "Campaign" },
    amount: { type: Number, required: true, default: 0 },
    currency: { type: String, default: "USD" },
    deliverables: { type: [String], default: [] },
    status: {
      type: String,
      enum: ["negotiating", "contract_sent", "won", "lost"],
      default: "negotiating",
      index: true,
    },
    probability: { type: Number, default: 50, min: 0, max: 100 },
    expectedRevenue: { type: Number, default: 0 },
    paymentTerms: { type: String },
    usageRights: { type: String },
    exclusivityClause: { type: String },
    notes: { type: String },
    closedAt: { type: Date },
  },
  { timestamps: true }
);

DealSchema.pre("save", function (next) {
  if (this.amount && this.probability !== undefined) {
    this.expectedRevenue = Math.round((this.amount * this.probability) / 100);
  }
  next();
});

DealSchema.index({ userId: 1, status: 1 });

export const Deal: Model<IDeal> = mongoose.models.Deal || mongoose.model<IDeal>("Deal", DealSchema);
export default Deal;
