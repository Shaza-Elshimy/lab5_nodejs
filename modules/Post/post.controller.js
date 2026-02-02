import { PostModel } from "../../database/models/post.model.js";
import catchError from "../../middleware/catchError.js";
import jwt from "jsonwebtoken";

const addPost = catchError(async (req, res) => {
//   const token = req.headers.token;

//   if (!token) {
//     return res.status(401).json({ msg: "unauthorized" });
//   }

//   jwt.verify(token, "app", async (err, decoded) => {
//     if (err) {
//       return res.status(401).json({ msg: "invalid token" });
//     }

//     req.body.user = decoded._id;
    req.body.user = req.user._id 
    const addedPost = await PostModel.create(req.body);
    
    res.status(201).json({
      msg: "post added successfully",
      data: addedPost
    });
//   });
});

const getPosts = catchError(async(req,res)=>{
   const posts = await PostModel.find({user: req.user._id}).select(["title","content", "user"]).populate("user")
    res.status(200).json({msg:"getting posts successed",data:posts})
})

const deletePost = catchError(async (req, res) => {
  const post = await PostModel.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id
  });

  if (!post) {
    return res.status(403).json({ msg: "not allowed or post not found" });
  }

  res.status(200).json({ msg: "post deleted successfully" });
});
export{addPost,getPosts , deletePost}
