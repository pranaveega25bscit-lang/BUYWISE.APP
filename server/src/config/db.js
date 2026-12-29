const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  if (process.env.USE_LOCAL_DB === 'true' || !uri) {
    global.__BUYWISE_LOCAL_DB__ = true;
    console.log('Database connected (local persistent store: server/data/buywise-db.json)');
    return;
  }
  global.__BUYWISE_LOCAL_DB__ = false;
  await mongoose.connect(uri);
  console.log('MongoDB connected');
};

module.exports = connectDB;
