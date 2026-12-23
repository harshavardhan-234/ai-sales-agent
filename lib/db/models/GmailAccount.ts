import mongoose, { Schema, Document, Model } from "mongoose";

export interface IGmailAccount extends Document {
  userId: mongoose.Types.ObjectId;
  email: string;
  encryptedAccessToken?: string;
  encryptedRefreshToken: string;
  tokenExpiry?: Date;
  scopes: string[];
  historyId?: string;
  watchExpiry?: Date;
  watchResourceId?: string;
  status: "connected" | "disconnected" | "expired" | "error";
  lastSyncAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const GmailAccountSchema = new Schema<IGmailAccount>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    encryptedAccessToken: { type: String },
    encryptedRefreshToken: { type: String, required: true },
    tokenExpiry: { type: Date },
    scopes: { type: [String], default: ["https://www.googleapis.com/auth/gmail.readonly", "https://www.googleapis.com/auth/gmail.send"] },
    historyId: { type: String },
    watchExpiry: { type: Date },
    watchResourceId: { type: String },
    status: { type: String, enum: ["connected", "disconnected", "expired", "error"], default: "connected" },
    lastSyncAt: { type: Date },
  },
  { timestamps: true }
);

GmailAccountSchema.index({ userId: 1, email: 1 }, { unique: true });

export const GmailAccount: Model<IGmailAccount> =
  mongoose.models.GmailAccount || mongoose.model<IGmailAccount>("GmailAccount", GmailAccountSchema);
export default GmailAccount;
