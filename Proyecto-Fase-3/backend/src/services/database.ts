import mongoose from 'mongoose';
import 'dotenv/config';

export class DatabaseService {
  static async connect(): Promise<void> {
    const mongoUri  = String(process.env.MONGODB_URI);
    
    try {
      await mongoose.connect(mongoUri);
      console.log('Connected to MongoDB');
    } catch (error) {
      console.error('MongoDB connection error:', error);
      throw error;
    }
  }

  static async disconnect(): Promise<void> {
    await mongoose.disconnect();
  }
}