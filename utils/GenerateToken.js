import jwt  from "jsonwebtoken";
import { configDotenv } from "dotenv";

export const GenerateToken=async(id,res)=>{
    const token= jwt.sign({id},process.env.JWT_SECRET || "secret",{expiresIn:"1d"});

    res.cookie("jwt",token,{httpOnly:true,maxAge:24*60*60*1000})
    return token
}

export default GenerateToken