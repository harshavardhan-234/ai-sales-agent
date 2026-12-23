import mongoose, { Schema, Document, Model } from "mongoose";

export interface IBrandScoreBreakdown {
  audienceMatch: number;
  productRelevance: number;
  creatorFit: number;
  budgetPotential: number;
  brandCredibility: number;
  campaignRelevance: number;
}

export interface IBrand extends Document {
  userId: mongoose.Types.ObjectId;
  name: string;
  normalizedDomain?: string;
  website?: string;
  industry?: string;
  description?: string;
  socialLinks?: {
    twitter?: string;
    linkedin?: string;
    instagram?: string;
    youtube?: string;
  };
  targetAudience?: string;
  collaborationHistory?: Array<{
    date: Date;
    type: string;
    summary: string;
  }>;
  score: number;
  scoreBreakdown?: IBrandScoreBreakdown;
  scoreReasoning?: string;
  researchSummary?: string;
  lastResearchedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const BrandSchema = new Schema<IBrand>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    name: { type: String, required: true, trim: true },
    normalizedDomain: { type: String, lowercase: true, trim: true },
    website: { type: String },
    industry: { type: String },
    description: { type: String },
    socialLinks: {
      twitter: { type: String },
      linkedin: { type: String },
      instagram: { type: String },
      youtube: { type: String },
    },
    targetAudience: { type: String },
    collaborationHistory: [
      {
        date: { type: Date, default: Date.now },
        type: { type: String },
        summary: { type: String },
      },
    ],
    score: { type: Number, default: 0, min: 0, max: 100, index: true },
    scoreBreakdown: {
      audienceMatch: { type: Number, default: 0 },
      productRelevance: { type: Number, default: 0 },
      creatorFit: { type: Number, default: 0 },
      budgetPotential: { type: Number, default: 0 },
      brandCredibility: { type: Number, default: 0 },
      campaignRelevance: { type: Number, default: 0 },
    },
    scoreReasoning: { type: String },
    researchSummary: { type: String },
    lastResearchedAt: { type: Date },
  },
  { timestamps: true }
);

BrandSchema.index({ userId: 1, name: 1 }, { unique: true });
BrandSchema.index({ userId: 1, score: -1 });

export const Brand: Model<IBrand> = mongoose.models.Brand || mongoose.model<IBrand>("Brand", BrandSchema);
export default Brand;
