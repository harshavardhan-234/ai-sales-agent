import mongoose, { Schema, Document, Model } from "mongoose";

export interface IAgentRun extends Document {
  userId: mongoose.Types.ObjectId;
  agentName: string;
  runId: string;
  triggerSource: "gmail_webhook" | "user_request" | "scheduled_job" | "manual";
  status: "running" | "completed" | "failed";
  toolCalls: Array<{
    toolName: string;
    durationMs: number;
    success: boolean;
    error?: string;
  }>;
  executionTimeMs: number;
  inputSummary?: string;
  outputSummary?: string;
  tokensUsed?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
  error?: string;
  createdAt: Date;
  updatedAt: Date;
}

const AgentRunSchema = new Schema<IAgentRun>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    agentName: { type: String, required: true, index: true },
    runId: { type: String, required: true, unique: true },
    triggerSource: {
      type: String,
      enum: ["gmail_webhook", "user_request", "scheduled_job", "manual"],
      default: "manual",
    },
    status: {
      type: String,
      enum: ["running", "completed", "failed"],
      default: "running",
      index: true,
    },
    toolCalls: [
      {
        toolName: { type: String, required: true },
        durationMs: { type: Number, default: 0 },
        success: { type: Boolean, default: true },
        error: { type: String },
      },
    ],
    executionTimeMs: { type: Number, default: 0 },
    inputSummary: { type: String },
    outputSummary: { type: String },
    tokensUsed: {
      promptTokens: { type: Number, default: 0 },
      completionTokens: { type: Number, default: 0 },
      totalTokens: { type: Number, default: 0 },
    },
    error: { type: String },
  },
  { timestamps: true }
);

AgentRunSchema.index({ userId: 1, createdAt: -1 });

export const AgentRun: Model<IAgentRun> =
  mongoose.models.AgentRun || mongoose.model<IAgentRun>("AgentRun", AgentRunSchema);
export default AgentRun;
