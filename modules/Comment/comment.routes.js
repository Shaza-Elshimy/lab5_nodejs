import express from "express";
import {addComment,getMyComments, updateComment, deleteComment} from "./comment.controller.js";
import {commentValidation} from "../../validation/commentValidation.js";
import {validationMiddleware} from "../../middleware/validationMiddleware.js";

import {tokenVerify} from "../../middleware/tokenVerify.js";

const commentRouter = express.Router();

commentRouter.post("/comments",validationMiddleware(commentValidation),tokenVerify,  addComment);
commentRouter.get("/comments", tokenVerify, getMyComments);
commentRouter.put("/comments/:id",validationMiddleware(commentValidation), tokenVerify, updateComment);
commentRouter.delete("/comments/:id", tokenVerify, deleteComment);

export default commentRouter;