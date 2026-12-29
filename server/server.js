require('dotenv').config();
const os = require('os');
const connectDB = require('./src/config/db');

const PORT = process.env.PORT || 5000;
const HOST = '0.0.0.0';

function getLocalIp() {
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === 'IPv4' && !net.internal) return net.address;
    }
  }
  return 'localhost';
}

(async () => {
  try {
    await connectDB();
    const app = require('./src/app');
    const seedData = require('./src/seed/seedData');
    await seedData();
    app.listen(PORT, HOST, () => {
      const ip = getLocalIp();
      console.log(`BUYWISE server running on http://localhost:${PORT}`);
      console.log(`Network access: http://${ip}:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
})();
