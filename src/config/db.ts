import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

export const connectDB = async (): Promise<void> => {
  try {
    const connStr = process.env.MONGODB_URI || 'mongodb://localhost:27017/mini-task-manager';
    await mongoose.connect(connStr);
    console.log('✅ MongoDB Connected successfully.');
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error);
    process.exit(1); // Hentikan aplikasi jika gagal konek DB
  }
};