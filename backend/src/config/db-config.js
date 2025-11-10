import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const connect = await mongoose.connect(process.env.MONGO_URL);
    console.log(`mongoDB connected: ${connect.connection.host}`);
  } catch (error) {
    console.log(error);
    throw new Error(error);
  }
};
