import mongoose from "mongoose";

export const connectDb = async () => {
  try {
    mongoose.connect(process.env.MONGO_URI);
    console.log(" MongoDB Connection Setup");
  } catch {
    console.log("MongoDB Connection Failed");
    process.exit(1);
  }
};
