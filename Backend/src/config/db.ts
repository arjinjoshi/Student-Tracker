import mongoose from "mongoose";
import config from "./config";

const connectDB = async () => {
    try{

        await mongoose.connect(config.MONGO_URI);
        console.log("Connected to MongoDB");

    }catch(err){
        console.log("DB connection error:", err);
        process.exit(1);
    }
}

export default connectDB;