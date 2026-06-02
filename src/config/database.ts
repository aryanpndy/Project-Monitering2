import mongoose from 'mongoose';
import { env } from './env';
import { logger } from './logger';

export const connectDatabase = async (): Promise<void> => {
  // Try to connect to the URI from .env first.
  const uri = env.MONGO_URI;
  try {
    logger.info('Connecting to MongoDB database...');
    await mongoose.connect(uri, {
      autoIndex: true,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    logger.info('🚀 MongoDB connected successfully.');
  } catch (initialError) {
    logger.warn('❌ Failed to connect to provided MongoDB URI. Attempting in‑memory server…');
    // Dynamically import mongodb-memory-server (dev dependency) to avoid pulling it in production.
    const { MongoMemoryServer } = await import('mongodb-memory-server');
    const mongod = await MongoMemoryServer.create();
    const memUri = mongod.getUri();
    try {
      await mongoose.connect(memUri, {
        autoIndex: true,
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000,
      });
      logger.info('🚀 In‑memory MongoDB started and connected successfully.');
    } catch (memError) {
      logger.error('❌ In‑memory MongoDB failed to start:', memError);
      process.exit(1);
    }
  }

  // Graceful shutdown handling
  mongoose.connection.on('error', (err) => {
    logger.error(`MongoDB connection runtime error: ${err}`);
  });

  mongoose.connection.on('disconnected', () => {
    logger.warn('MongoDB disconnected. Attempting to reconnect...');
  });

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
