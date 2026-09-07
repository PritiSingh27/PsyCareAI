import mongoose, { Document, Schema, Types } from "mongoose";

export interface ISubscriptionHistory extends Document {
  userId: Types.ObjectId;
  plan: "basic" | "premium";
  price: number;
  billingCycle: string;
  startedAt: Date;
  expiresAt: Date;
  status: "active" | "expired" | "cancelled";
  createdAt: Date;
  updatedAt: Date;
}

const subscriptionSchema = new Schema<ISubscriptionHistory>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    plan: {
      type: String,
      enum: ["basic", "premium"],
      required: true,
    },
    price: { type: Number, required: true },
    billingCycle: { type: String, default: "monthly" },
    startedAt: { type: Date, required: true },
    expiresAt: { type: Date, required: true },
    status: {
      type: String,
      enum: ["active", "expired", "cancelled"],
      default: "active",
    },
  },
  { timestamps: true }
);

export const SubscriptionHistory = mongoose.model<ISubscriptionHistory>(
  "SubscriptionHistory",
  subscriptionSchema
);
