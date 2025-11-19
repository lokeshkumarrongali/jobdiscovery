import dotenv from 'dotenv';
import http from 'http';

import app from './app.js';
import connectDB from './config/db.js';

dotenv.config();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    const server = http.createServer(app);

    server.listen(PORT, () => {
      console.log(`Guidance Portal backend running on port ${PORT}`);
    });

    server.on('error', (error) => {
      console.error('Server error placeholder:', error.message);
    });
  } catch (error) {
    console.error('Database connection failed (placeholder handler):', error.message);
    process.exit(1);
  }
};

startServer();
