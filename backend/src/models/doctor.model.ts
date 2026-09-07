import mongoose, { Document, Schema, Types } from "mongoose";

export interface IDoctorProfile extends Document {
  userId: Types.ObjectId;
  licenseNumber: string;
  specialization: string;
  verified: boolean;
  bio?: string;
  createdAt: Date;
  updatedAt: Date;
}

const doctorProfileSchema = new Schema<IDoctorProfile>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
      index: true,
    },
    licenseNumber: {
      type: String,
      required: true,
      trim: true,
    },
    specialization: {
      type: String,
      required: true,
      trim: true,
    },
    verified: {
      type: Boolean,
      default: false,
    },
    bio: {
      type: String,
      trim: true,
      default: "",
    },
  },
  { timestamps: true }
);

export const DoctorProfile = mongoose.model<IDoctorProfile>("DoctorProfile", doctorProfileSchema);
