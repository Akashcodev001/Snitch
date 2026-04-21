import mongoose from "mongoose";
import { config } from "./config.js";

const connectDB = async () => {
  await mongoose.connect(config.MONGO_URI);
  console.log("Mongo DB Connected"); 
};

export default connectDB;