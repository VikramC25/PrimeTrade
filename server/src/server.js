require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`\n🚀 PrimeTrade API Server running on port ${PORT}`);
    console.log(`📚 API Docs:    http://localhost:${PORT}/api-docs`);
    console.log(`❤️  Health:      http://localhost:${PORT}/api/health`);
    console.log(`🔗 API Base:    http://localhost:${PORT}/api/v1\n`);
  });
};

startServer();
