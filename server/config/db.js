const mongoose = require('mongoose');

const connectDB = async () => {
  const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/leaddesk_mini';

  if (!process.env.MONGO_URI) {
    console.error('[CRITICAL WARNING] process.env.MONGO_URI is missing in Environment Variables!');
  }

  try {
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`[Database] MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`[Database Connection Error]: ${error.message}`);
  }
};

module.exports = connectDB;
