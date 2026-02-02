import express from 'express'
import {addPost,getPosts,deletePost} from './post.controller.js'
import { tokenVerify } from '../../middleware/tokenVerify.js'
import { postValidation } from '../../validation/postValidation.js'
import { validationMiddleware } from '../../middleware/validationMiddleware.js'

const postRouter =express.Router()

postRouter.post("/posts",validationMiddleware(postValidation),tokenVerify,addPost)
postRouter.get("/posts",tokenVerify,getPosts)
postRouter.delete("/posts/:id",tokenVerify,deletePost)

export default postRouter