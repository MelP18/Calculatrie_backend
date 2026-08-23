const mongoose = require("mongoose");

let isConnected = false;

const connectDB = async () => {
  if (isConnected) return mongoose;

  const db = await mongoose.connect(process.env.MONGODB_URI);
  isConnected = db.connections[0].readyState === 1;
  console.log("MongoDB connecté");
  return db;
};

module.exports = connectDB;
