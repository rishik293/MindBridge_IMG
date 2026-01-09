import mongoose from "mongoose";

const moodSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    date: {
      type: String, // YYYY-MM-DD
      required: true,
    },
    mood: {
      type: String,
      enum: ["good", "neutral", "bad"],
      required: true,
    },
    visibility: {
      type: String,
      enum: ["private", "circle", "public"],
      default: "private",
    },
  },
  { timestamps: true }
);

// one mood per user per day
moodSchema.index({ user: 1, date: 1 }, { unique: true });

export default mongoose.model("Mood", moodSchema);
