require('dotenv').config();
const connectDB = require('../config/db');

(async () => {
  await connectDB();
  const mongoose = require('mongoose');
  const seedData = require('./seedData');
  await seedData();
  if (!global.__BUYWISE_LOCAL_DB__) await mongoose.disconnect();
  console.log('Seed complete');
  process.exit(0);
})();
