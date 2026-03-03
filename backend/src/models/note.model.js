import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    images: [
      {
        imageUrl: { type: String },
      },
    ],
  },
  { timestamps: true },
);

export const noteModel = mongoose.model("Note", noteSchema);
