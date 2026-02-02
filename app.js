import express from  "express"
import {connection} from "./database/dbConnection.js"
import { UserModel } from "./database/models/user.model.js";
import userRouter from "./modules/User/user.routes.js";
import { PostModel } from "./database/models/post.model.js";
import postRouter from "./modules/Post/post.routes.js"
import { CommentModel } from "./database/models/comment.model.js";
import commentRouter from "./modules/Comment/comment.routes.js";

const app= express();
app.use(express.json())

app.use(userRouter)
app.use(postRouter)
app.use(commentRouter)

connection;
UserModel;
PostModel;
CommentModel;

app.listen(4000,()=>{
console.log("server is running: on port 4000");

})