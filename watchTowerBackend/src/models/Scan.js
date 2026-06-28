import mongoose from "mongoose";

const scanSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    type: {
      type: String,
      enum: ["message", "url", "job"],
      required: true,
    },
    content: {
      type: String,
      required: true,
      trim: true,
      maxlength: 12000,
    },
    riskScore: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    verdict: {
      type: String,
      enum: ["Low Risk", "Suspicious", "High Risk", "Critical"],
      required: true,
    },
    category: {
      type: String,
      required: true,
      default: "Unknown",
    },
    signals: {
      type: [String],
      default: [],
    },
    explanation: {
      type: String,
      required: true,
    },
    suggestions: {
      type: [String],
      default: [],
    },
    model: {
      type: String,
      default: "heuristic",
    },
    saved: {
      type: Boolean,
      default: false,
    },
    emailed: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

scanSchema.index({ user: 1, createdAt: -1 });
scanSchema.index({ user: 1, saved: 1 });

export const Scan = mongoose.model("Scan", scanSchema);
