import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import projectRoutes from './routes/projects.routes.js';
import authRoutes from './routes/auth.routes.js';
import { verifyToken } from './middleware/auth.middleware.js';

dotenv.config();

const app = express();
const PORT = process.env.port || process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI ? process.env.MONGODB_URI.trim() : '';

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection with fallback to in-memory
let dbConnected = false;
global.dbConnected = false;

if (MONGODB_URI) {
  mongoose.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => {
      console.log('✓ MongoDB connected successfully');
      dbConnected = true;
      global.dbConnected = true;
    })
    .catch(err => {
      console.warn('⚠ MongoDB connection failed:', err.message);
      console.warn('✓ Falling back to in-memory storage...');
      dbConnected = false;
      global.dbConnected = false;
    });
} else {
  console.warn('⚠ MONGODB_URI not set in .env');
  console.warn('✓ Using in-memory storage...');
}

// Auth routes (public)
app.use('/api/auth', authRoutes);

// Project routes (public)
app.use('/api/projects', projectRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    message: 'Server is running',
    database: global.dbConnected ? 'MongoDB' : 'In-Memory'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`\n✓ Backend server running on http://localhost:${PORT}`);
});
