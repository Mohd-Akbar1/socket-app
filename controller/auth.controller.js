import User from "../model/userSchema.js";
import bcrypt from "bcrypt"
import GenerateToken from "../utils/GenerateToken.js";




export const RegisterUser=async(req,res)=>{
    const { fullname, username, password, gender } = req.body;
    if (!fullname || !username || !password || !gender) {
        return res.status(400).json({ error: "All fields are required" });
    }

    const user=await User.findOne({username})
    if(user){
        return res.status(400).json({error:"User already exist"})
    }

    //hashing password

    const HashedPassword=await bcrypt.hash(password,10)

   const BoyprofilePicture=`https://avatar.iran.liara.run/public/boy?name=${fullname}`
   const girlProfilePicture=`https://avatar.iran.liara.run/public/girl?name=${fullname}`

    
   const newUser=await User.create({
        fullname,
        username,
        password:HashedPassword,
        gender,
        profilePic: gender === "male" ? BoyprofilePicture : girlProfilePicture,
    })
    await GenerateToken(newUser._id,res)
    res.status(201).json({user:newUser})

}

export const LoginUser=async(req,res)=>{
   try {
    const {username,password}=req.body

    console.log(req.body)

    if(!username || !password){
        return res.status(400).json({error:"All fields are required"})
    }

    const user=await User.findOne({username})

    if(!user){
        return res.status(400).json({error:"User not found"})
    }

    const isMatch=await bcrypt.compare(password,user.password)

    if(!isMatch){
        return res.status(400).json({error:"Invalid credentials"})
    }

    await GenerateToken(user._id,res)
    res.status(200).json({user})



    
   } catch (error) {
    
   }
}

export const LogoutUser=(req,res)=>{
    try {
        res.cookie("jwt","",{httpOnly:true,maxAge:0})
        res.status(200).json({message:"Logout successfully"})
        
    } catch (error) {
        
    }
}

export default {LoginUser,RegisterUser,LogoutUser}