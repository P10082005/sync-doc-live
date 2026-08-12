const mongoose = require("mongoose");

async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is required. Copy .env.example to .env and set it.");

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    console.log("MongoDB connected");
  } catch (error) {
    console.warn("MongoDB connection failed, continuing in demo mode:", error.message);
    mongoose.connection.readyState = 0;
  }
}

module.exports = connectDB;
