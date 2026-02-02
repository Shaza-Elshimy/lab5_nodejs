import express from 'express'
import { signin, signup,deleteUser, verifyAccount} from './user.controller.js'
import { checkEmail } from '../../middleware/checkEmail.js'
import  userValidation  from '../../validation/userValidation.js'
import { validationMiddleware } from '../../middleware/validationMiddleware.js'
import { hashPass } from '../../middleware/hashPassword.js'

const userRouter =express.Router()

userRouter.post("/signup",validationMiddleware(userValidation),checkEmail,hashPass,signup)
userRouter.post("/signin",checkEmail,signin)
userRouter.delete("/users/:id",deleteUser)
userRouter.get("/verifyAccount/:email",verifyAccount)

export default userRouter