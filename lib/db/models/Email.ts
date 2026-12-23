import mongoose, { Schema, Document, Model } from "mongoose";

export type EmailCategory =
  | "collaboration"
  | "sponsorship"
  | "business"
  | "affiliate"
  | "partnership"
  | "newsletter"
  | "spam"
  | "personal"
  | "other";

export interface IEmail extends Document {
  userId: mongoose.Types.ObjectId;
  gmailAccountId: mongoose.Types.ObjectId;
  gmailMessageId: string;
  threadId: string;
  from: {
    name?: string;
    email: string;
  };
  to: Array<{
    name?: string;
    email: string;
  }>;
  subject: string;
  snippet?: string;
  bodyText: string;
  bodyHtml?: string;
  receivedAt: Date;
  category: EmailCategory;
  isCollaboration: boolean;
  aiScore: number;
  extractedData?: {
    brandName?: string;
    contactName?: string;
    senderEmail?: string;
    budgetEstimated?: number;
    deliverables?: string[];
    deadline?: string;
    productDescription?: string;
    requestedAction?: string;
    confidence?: number;
  };
  processed: boolean;
  processedAt?: Date;
  brandId?: mongoose.Types.ObjectId;
  leadId?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const EmailSchema = new Schema<IEmail>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    gmailAccountId: { type: Schema.Types.ObjectId, ref: "GmailAccount", required: true, index: true },
    gmailMessageId: { type: String, required: true },
    threadId: { type: String, required: true, index: true },
    from: {
      name: { type: String },
      email: { type: String, required: true, lowercase: true, trim: true },
    },
    to: [
      {
        name: { type: String },
        email: { type: String, required: true, lowercase: true, trim: true },
      },
    ],
    subject: { type: String, default: "" },
    snippet: { type: String },
    bodyText: { type: String, default: "" },
    bodyHtml: { type: String },
    receivedAt: { type: Date, required: true, index: true },
    category: {
      type: String,
      enum: [
        "collaboration",
        "sponsorship",
        "business",
        "affiliate",
        "partnership",
        "newsletter",
        "spam",
        "personal",
        "other",
      ],
      default: "other",
      index: true,
    },
    isCollaboration: { type: Boolean, default: false, index: true },
    aiScore: { type: Number, default: 0, min: 0, max: 100 },
    extractedData: {
      brandName: { type: String },
      contactName: { type: String },
      senderEmail: { type: String },
      budgetEstimated: { type: Number },
      deliverables: { type: [String] },
      deadline: { type: String },
      productDescription: { type: String },
      requestedAction: { type: String },
      confidence: { type: Number },
    },
    processed: { type: Boolean, default: false, index: true },
    processedAt: { type: Date },
    brandId: { type: Schema.Types.ObjectId, ref: "Brand" },
    leadId: { type: Schema.Types.ObjectId, ref: "Lead" },
  },
  { timestamps: true }
);

EmailSchema.index({ userId: 1, gmailMessageId: 1 }, { unique: true });
EmailSchema.index({ userId: 1, isCollaboration: 1, processed: 1 });

export const Email: Model<IEmail> = mongoose.models.Email || mongoose.model<IEmail>("Email", EmailSchema);
export default Email;
