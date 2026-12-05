import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import process from 'node:process';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Main route
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'MtaaConnect backend is running!',
  });
});

// Authentication routes
app.use('/api/auth', authRoutes);

// Start server
const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`MtaaConnect backend running on port ${PORT}`);
  });
};

startServer();