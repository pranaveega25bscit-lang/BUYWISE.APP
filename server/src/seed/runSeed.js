require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const seedData = require('./seedData');

(async () => {
  await connectDB();
  await seedData();
  await mongoose.disconnect();
  console.log('Seed complete');
  process.exit(0);
})();
