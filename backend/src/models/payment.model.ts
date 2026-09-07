import mongoose, { Document, Schema, Types } from "mongoose";

export interface IPayment extends Document {
  userId: Types.ObjectId;
  amount: number;
  currency: string;
  provider: string;
  providerPaymentId: string;
  status: "pending" | "success" | "failed" | "refunded";
  relatedAssessmentId?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const paymentSchema = new Schema<IPayment>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    amount: { type: Number, required: true },
    currency: { type: String, default: "INR" },
    provider: { type: String, required: true },
    providerPaymentId: { type: String, required: true },
    status: {
      type: String,
      enum: ["pending", "success", "failed", "refunded"],
      default: "pending",
    },
    relatedAssessmentId: {
      type: Schema.Types.ObjectId,
      ref: "AssessmentResponse",
      default: null,
    },
  },
  { timestamps: true }
);

// Compound index on userId and createdAt
paymentSchema.index({ userId: 1, createdAt: -1 });

export const Payment = mongoose.model<IPayment>("Payment", paymentSchema);
