import mongoose from 'mongoose';
import { env } from './env';
import { logger } from './logger';

export const connectDatabase = async (): Promise<void> => {
  const options = {
    autoIndex: true,
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
  };

  try {
    logger.info('Connecting to MongoDB database...');
    await mongoose.connect(env.MONGO_URI, options);
    logger.info('🚀 MongoDB connected successfully.');
  } catch (error) {
    logger.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }

  mongoose.connection.on('error', (err) => {
    logger.error(`MongoDB connection runtime error: ${err}`);
  });

  mongoose.connection.on('disconnected', () => {
    logger.warn('MongoDB disconnected. Attempting to reconnect...');
  });

  // Graceful shutdown
  process.on('SIGINT', async () => {
    try {
      await mongoose.connection.close();
      logger.info('MongoDB connection closed through app termination.');
      process.exit(0);
    } catch (err) {
      logger.error('Error during MongoDB connection close:', err);
      process.exit(1);
    }
  });
};
