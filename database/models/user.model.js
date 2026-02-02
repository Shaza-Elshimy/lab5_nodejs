
import mongoose, { model } from "mongoose";
import { PostModel } from "./post.model.js";

const UserSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        minlength:3,
        maxlength:50
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        min:18,
        max:50,
        required:true
    },
    age:{
        type:Number,
        min:18,
        max:50,
        required:true
    },
    isConfermed:{
        type:Boolean,
        default:false
    },
    role:{

        type:String,
        enum:["user","admin"],
        default:"user"
    }
},{
        timestamps:true
  });

UserSchema.pre("findOneAndDelete", async function () {
  const userId = this.getQuery()._id;
  await PostModel.deleteMany({ user: userId });
});
export const UserModel = model("User", UserSchema);