import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();


const connectDB = async () => {
    try{
        const db = await mongoose.connect(process.env.MONGO_URL as string);
        console.log("MongoDB connected to:", db.connection.name);
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
    }
};

export default connectDB;