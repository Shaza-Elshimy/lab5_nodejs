import mogoose ,{connect} from "mongoose";

export const connection = connect("mongodb://127.0.0.1:27017/DB2")
.then(()=>console.log("database is connected"))
.catch((err)=>console.log(err));