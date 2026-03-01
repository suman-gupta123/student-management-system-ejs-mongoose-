import mongoose from "mongoose";

const connectDB = async (url) => {
  try {
    const dbOption = {
      dbName: "srm", // database name
    };

    const response = await mongoose.connect(url, dbOption);
    console.log("Database connected successfully");
  } catch (error) {
    console.error("Database connection error:", error.message);
  }
};

export default connectDB;