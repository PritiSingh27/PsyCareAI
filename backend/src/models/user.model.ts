import mongoose, { Document, Schema, Types } from "mongoose";

export interface IUserProfile {
  age?: number;
  gender?: string;
  phone?: string;
}

export interface ISubscriptionEmbed {
  plan: "none" | "basic" | "premium";
  status: "active" | "expired" | "cancelled";
  startedAt?: Date;
  expiresAt?: Date;
}

export interface IUser extends Document {
  name: string;
  email: string;
  passwordHash: string;
  role: "user" | "doctor" | "system_admin";
  status: "active" | "blocked";
  profile?: IUserProfile;
  freeAssessmentsUsed: number;
  subscription: ISubscriptionEmbed;
  assignedDoctor?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    passwordHash: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["user", "doctor", "system_admin"],
      default: "user",
    },
    status: {
      type: String,
      enum: ["active", "blocked"],
      default: "active",
    },
    profile: {
      age: { type: Number },
      gender: { type: String, trim: true },
      phone: { type: String, trim: true },
    },
    freeAssessmentsUsed: {
      type: Number,
      default: 0,
    },
    subscription: {
      plan: {
        type: String,
        enum: ["none", "basic", "premium"],
        default: "none",
      },
      status: {
        type: String,
        enum: ["active", "expired", "cancelled"],
        default: "active",
      },
      startedAt: { type: Date },
      expiresAt: { type: Date },
    },
    assignedDoctor: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  { timestamps: true }
);

export const User = mongoose.model<IUser>("User", userSchema);
