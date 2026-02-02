import mongoose, { model } from "mongoose";
import { CommentModel } from "./comment.model.js";

const PostSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    content:{
        type:String,
        required:true
    },
    user:{
        type:mongoose.Types.ObjectId,
        ref:"User"
    }
},{
        timestamps:true
  });

PostSchema.pre("findOneAndDelete", async function () {
  const postId = this.getQuery()._id;
  await CommentModel.deleteMany({ post: postId });
});

export const PostModel = model("Post", PostSchema);
