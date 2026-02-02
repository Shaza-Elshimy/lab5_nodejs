import { UserModel } from "../../database/models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import sendEmail from "../../Email/email.js";
import catchError from "../../middleware/catchError.js";

const signup = catchError(async (req, res) => {

    // let foundUser = await UserModel.findOne({ email: req.body.email });
    // if (foundUser) {
    //   return res.status(409).json({ msg: "email already exists" });
    // }

    // const hashedPassword = bcrypt.hashSync(req.body.password, 8);

    // let user = new UserModel({ ...req.body, password: hashedPassword });
    const user =  new UserModel(req.body)
    let addUser = await user.save();
    sendEmail(req.body.email)
    console.log("User in DB:", addUser);
    addUser.password=undefined; 
    res.status(201).json({ msg: "created", data: addUser });

});

const signin =catchError(async(req,res)=>{
    let foundUser =await UserModel.findOne({email:req.body.email})

    if(foundUser){
        
        let matchPass =bcrypt.compareSync(req.body.password,foundUser.password);
        if(matchPass){
            let token =jwt.sign({_id:foundUser.id,role:foundUser.role,name:foundUser.name},"app")

            if(foundUser.isConfermed==false){
                return res.status(401).json({msg:"please verify your email to login"})
            }   
            res.status(200).json({msg:"welcome in app",data:foundUser,token:token})
        }else{
            res.status(422).json({msg:"Unauthorized , invalid password"})
        }
    }else{
        res.status(404).json({msg:"user not found ,please signup"})
    }
})

const deleteUser =catchError( ( async(req,res) => {
    const id = req.params.id
    const deletedUser = await UserModel.findByIdAndDelete(id)
    await deletedUser.deleteOne()  
    res.status(200).json({message: "deleted", data: deletedUser})
}
))

const verifyAccount =catchError( async (req, res) => {

    const token = req.params.email;
    jwt.verify(token, "myEmail", async (err, decoded) => {
      if (err) {
        return res.status(401).json({ msg: "invalid or expired token" });
      }

      const updatedUser =catchError(await UserModel.findOneAndUpdate(
        { email: decoded.email },
        { isConfermed: true },
        { new: true }
      ));

      if (!updatedUser) {
        return res.status(404).json({ msg: "user not found" });
      }

      res.status(200).json({ msg: "verified", data: updatedUser });
    });
});
export { signup ,signin,deleteUser ,verifyAccount};
