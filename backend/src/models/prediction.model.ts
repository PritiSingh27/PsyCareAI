import mongoose, { Document, Schema, Types } from "mongoose";

export interface IPrediction extends Document {
  userId: Types.ObjectId;
  assessmentResponseId: Types.ObjectId;
  rawModelOutput: string;
  predictedCondition: string;
  confidence: number;
  riskLevel: "low" | "moderate" | "high" | "crisis";
  suggestedNextSteps: string[];
  reviewedByDoctor: boolean;
  doctorId?: Types.ObjectId;
  doctorNotes?: string;
  doctorOverrideCondition?: string;
  urgentReview?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const predictionSchema = new Schema<IPrediction>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    assessmentResponseId: {
      type: Schema.Types.ObjectId,
      ref: "AssessmentResponse",
      required: true,
      unique: true,
    },
    rawModelOutput: { type: String, required: true },
    predictedCondition: { type: String, required: true },
    confidence: { type: Number, required: true, min: 0, max: 1 },
    riskLevel: {
      type: String,
      enum: ["low", "moderate", "high", "crisis"],
      required: true,
    },
    suggestedNextSteps: [{ type: String }],
    reviewedByDoctor: { type: Boolean, default: false },
    doctorId: { type: Schema.Types.ObjectId, ref: "User", default: null },
    doctorNotes: { type: String, default: null },
    doctorOverrideCondition: { type: String, default: null },
    urgentReview: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Compound index on userId and createdAt
predictionSchema.index({ userId: 1, createdAt: -1 });

export const Prediction = mongoose.model<IPrediction>("Prediction", predictionSchema);
