import mongoose, { Schema, Document, Model } from "mongoose";

export interface IUserPreferences {
  autoResearchBrands: boolean;
  minLeadScoreForAutoReplyDraft: number;
  requireApprovalBeforeSending: boolean;
  defaultFollowUpScheduleDays: number[];
  emailSignature?: string;
  minimumBudget?: number;
  preferredDeliverables?: string[];
}

export interface IUser extends Document {
  name: string;
  email: string;
  image?: string;
  role: "creator" | "admin" | "member";
  youtubeChannel?: {
    channelId?: string;
    channelName?: string;
    niche?: string;
    subscriberCount?: number;
    averageViews?: number;
    engagementRate?: number;
    description?: string;
  };
  preferences: IUserPreferences;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true, lowercase: true, trim: true },
    image: { type: String },
    role: { type: String, enum: ["creator", "admin", "member"], default: "creator" },
    youtubeChannel: {
      channelId: { type: String },
      channelName: { type: String },
      niche: { type: String },
      subscriberCount: { type: Number, default: 0 },
      averageViews: { type: Number, default: 0 },
      engagementRate: { type: Number, default: 0 },
      description: { type: String },
    },
    preferences: {
      autoResearchBrands: { type: Boolean, default: true },
      minLeadScoreForAutoReplyDraft: { type: Number, default: 60 },
      requireApprovalBeforeSending: { type: Boolean, default: true },
      defaultFollowUpScheduleDays: { type: [Number], default: [3, 7, 14] },
      emailSignature: { type: String, default: "Best regards,\nPartnerships Team" },
      minimumBudget: { type: Number, default: 500 },
      preferredDeliverables: { type: [String], default: ["Dedicated Video", "Integrated Sponsor", "YouTube Shorts"] },
    },
  },
  { timestamps: true }
);

export const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>("User", UserSchema);
export default User;
