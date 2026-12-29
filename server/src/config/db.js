const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  if (process.env.USE_INMEMORY_DB === 'true' || !uri) {
    const { MongoMemoryServer } = require('mongodb-memory-server');
    const mongod = await MongoMemoryServer.create();
    const memUri = mongod.getUri('buywise');
    await mongoose.connect(memUri);
    console.log('MongoDB connected (in-memory)');
    return;
  }
  await mongoose.connect(uri);
  console.log('MongoDB connected');
};

module.exports = connectDB;
