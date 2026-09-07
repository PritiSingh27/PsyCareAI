import mongoose, { Document, Schema, Types } from "mongoose";

export interface IQuestion {
  _id?: Types.ObjectId;
  text: string;
  type: "scale" | "boolean" | "mcq";
  options?: string[];
  weight: number;
}

export interface IAssessment extends Document {
  title: string;
  description: string;
  questions: IQuestion[];
  version: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const questionSchema = new Schema<IQuestion>(
  {
    text: { type: String, required: true },
    type: { type: String, enum: ["scale", "boolean", "mcq"], required: true },
    options: [{ type: String }],
    weight: { type: Number, default: 1 },
  },
  { _id: true }
);

const assessmentSchema = new Schema<IAssessment>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    questions: [questionSchema],
    version: { type: Number, default: 1 },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

export const Assessment = mongoose.model<IAssessment>("Assessment", assessmentSchema);
