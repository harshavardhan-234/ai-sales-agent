import mongoose, { Schema, Document, Model } from "mongoose";

export interface IConversationMessage {
  messageId: string;
  sender: "brand" | "creator" | "ai_assistant";
  senderEmail: string;
  body: string;
  sentAt: Date;
  metadata?: Record<string, unknown>;
}

export interface IConversation extends Document {
  userId: mongoose.Types.ObjectId;
  leadId?: mongoose.Types.ObjectId;
  brandId?: mongoose.Types.ObjectId;
  gmailThreadId: string;
  subject: string;
  participants: string[];
  messages: IConversationMessage[];
  status: "active" | "waiting_on_creator" | "waiting_on_brand" | "closed";
  lastMessageAt: Date;
  summary?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ConversationSchema = new Schema<IConversation>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    leadId: { type: Schema.Types.ObjectId, ref: "Lead", index: true },
    brandId: { type: Schema.Types.ObjectId, ref: "Brand", index: true },
    gmailThreadId: { type: String, required: true },
    subject: { type: String, default: "" },
    participants: { type: [String], default: [] },
    messages: [
      {
        messageId: { type: String, required: true },
        sender: { type: String, enum: ["brand", "creator", "ai_assistant"], required: true },
        senderEmail: { type: String, required: true },
        body: { type: String, default: "" },
        sentAt: { type: Date, default: Date.now },
        metadata: { type: Schema.Types.Mixed },
      },
    ],
    status: {
      type: String,
      enum: ["active", "waiting_on_creator", "waiting_on_brand", "closed"],
      default: "active",
      index: true,
    },
    lastMessageAt: { type: Date, default: Date.now, index: true },
    summary: { type: String },
  },
  { timestamps: true }
);

ConversationSchema.index({ userId: 1, gmailThreadId: 1 }, { unique: true });

export const Conversation: Model<IConversation> =
  mongoose.models.Conversation || mongoose.model<IConversation>("Conversation", ConversationSchema);
export default Conversation;
