import express from 'express';
import cors from 'cors';
import path from 'path';
import mongoose from 'mongoose';
import { env } from './config/env';
import enquiryRoutes from './routes/enquiryRoutes';
import adminRoutes from './routes/adminRoutes';

const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.resolve(process.cwd(), 'uploads')));

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    database: mongoose.connection.readyState === 1 ? 'mongodb' : 'in-memory-fallback',
  });
});

app.use('/api/enquiries', enquiryRoutes);
app.use('/api/admin', adminRoutes);

async function start() {
  if (env.mongodbUri) {
    try {
      await mongoose.connect(env.mongodbUri);
      console.log('Connected to MongoDB');
    } catch (err) {
      console.warn('MongoDB connection failed, using in-memory fallback:', err);
    }
  } else {
    console.log('MONGODB_URI not set — running with in-memory fallback store');
  }

  app.listen(env.port, () => {
    console.log(`Server listening on http://localhost:${env.port}`);
  });
}

start();
