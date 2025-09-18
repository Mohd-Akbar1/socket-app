import mongoose from "mongoose";    

export const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/chatappsocket");
        console.log("Database Connected");
    } catch (error) {
        console.log(error);
    }
}