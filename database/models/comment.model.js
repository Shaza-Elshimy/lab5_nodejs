import mongoose, { model } from "mongoose";

const CommentSchema = new mongoose.Schema({
  content: {
    type: String,
    required: true
  },
  user: {
    type: mongoose.Types.ObjectId,
    ref: "User",
    required: true
  },
  post: {
    type: mongoose.Types.ObjectId,
    ref: "Post",
    required: true
  }
}, {
  timestamps: true
});

export const CommentModel = model("Comment", CommentSchema);