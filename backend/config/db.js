import mongoose from "mongoose";

const connectDatabase = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/task-time-tracking';

  if (!uri) {
    throw new Error("MONGODB_URI is not defined");
  }

  await mongoose.connect(uri);
  console.log("MongoDB connected");
};

export default connectDatabase;
