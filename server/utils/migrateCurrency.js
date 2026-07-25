const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
const connectDB = require('../config/db');
const mongoose = require('mongoose');

const migrate = async () => {
  try {
    await connectDB();
    const db = mongoose.connection.db;
    const collection = db.collection('leads');

    await collection.updateMany({}, [
      {
        $set: {
          budget: {
            $switch: {
              branches: [
                { case: { $regexMatch: { input: "$budget", regex: "500" } }, then: "₹50,000–₹2,00,000" },
                { case: { $regexMatch: { input: "$budget", regex: "2,000" } }, then: "₹2,00,000–₹5,00,000" },
                { case: { $regexMatch: { input: "$budget", regex: "5,000" } }, then: "₹5,00,000–₹10,00,000" },
                { case: { $regexMatch: { input: "$budget", regex: "10,000" } }, then: "₹10,00,000+" }
              ],
              default: "₹2,00,000–₹5,00,000"
            }
          }
        }
      }
    ]);

    console.log('[Migration] All MongoDB lead currencies updated to Rupees (₹)');
    process.exit(0);
  } catch (error) {
    console.error('[Migration Error]', error);
    process.exit(1);
  }
};

migrate();
