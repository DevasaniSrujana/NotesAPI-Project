import mongoose from "mongoose";

const connectDB = async () => {
  await mongoose.connect(process.env.MONGODB_URL);
  console.log("connected to db");
};

export default connectDB;
