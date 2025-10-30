const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI;

    if (!mongoURI) {
      throw new Error("MONGODB_URI is not defined in .env file");
    }

    await mongoose.connect(mongoURI);

    console.log("✅ MongoDB Connected Successfully!");
    console.log(` Database: ${mongoose.connection.name}`);
  } catch (error) {
    console.error(" MongoDB Connection Error:", error.message);
    console.error("\n Make sure you:");
    console.error("   1. Created a .env file in the backend folder");
    console.error("   2. Added your MongoDB Atlas connection string");
    console.error(
      "   3. Replaced <username>, <password>, and <cluster> with your values"
    );
    process.exit(1);
  }
};

module.exports = connectDB;
