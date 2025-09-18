import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import authRoute from "./routes/auth.route.js";
import { connect } from "http2";
import { connectDB } from "./db/connection.js";
const app = express();


app.use(express.json());
app.get("/",(req,res)=>{
    res.send("hello world");
})

app.use('/api/auth',authRoute)

app.listen(8000,()=>{
    connectDB();
    console.log("server is running on port 8000");
})