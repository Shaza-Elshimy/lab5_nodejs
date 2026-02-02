import { CommentModel } from "../../database/models/comment.model.js";
import catchError from "../../middleware/catchError.js";


export const addComment =catchError( async (req, res) => {
  const comment = await CommentModel.create({
    content: req.body.content,
    post: req.body.post,
    user: req.user._id
  });

  res.status(201).json({
    msg: "comment added successfully",
    data: comment
  });
});


export const getMyComments = catchError(async (req, res) => {
  const comments = await CommentModel.find({ user: req.user._id })
    .populate("post", "title")
    .populate("user", "name");

  res.status(200).json({
    msg: "success",
    data: comments
  });
});


export const updateComment =catchError( async (req, res) => {
  const comment = await CommentModel.findOneAndUpdate(
    {
      _id: req.params.id,
      user: req.user._id
    },
    { content: req.body.content },
    { new: true }
  );

  if (!comment) {
    return res.status(403).json({ msg: "not allowed" });
  }

  res.status(200).json({
    msg: "comment updated",
    data: comment
  });
});


export const deleteComment = catchError(async (req, res) => {
  const comment = await CommentModel.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id
  });

  if (!comment) {
    return res.status(403).json({ msg: "not allowed" });
  }

  res.status(200).json({ msg: "comment deleted" });
});