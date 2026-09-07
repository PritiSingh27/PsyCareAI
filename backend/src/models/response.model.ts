import mongoose, { Document, Schema, Types } from "mongoose";

export interface IAnswer {
  questionId: Types.ObjectId;
  value: number;
}

export interface IAssessmentResponse extends Document {
  userId: Types.ObjectId;
  assessmentId: Types.ObjectId;
  answers: IAnswer[];
  score: number;
  submittedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const answerSchema = new Schema<IAnswer>(
  {
    questionId: { type: Schema.Types.ObjectId, required: true },
    value: { type: Number, required: true },
  },
  { _id: false }
);

const assessmentResponseSchema = new Schema<IAssessmentResponse>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    assessmentId: {
      type: Schema.Types.ObjectId,
      ref: "Assessment",
      required: true,
    },
    answers: [answerSchema],
    score: { type: Number, required: true, default: 0 },
    submittedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

// Compound index on assessmentId and userId
assessmentResponseSchema.index({ assessmentId: 1, userId: 1 });

export const AssessmentResponse = mongoose.model<IAssessmentResponse>(
  "AssessmentResponse",
  assessmentResponseSchema
);
