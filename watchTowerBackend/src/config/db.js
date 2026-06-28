import mongoose from 'mongoose';
import { env } from './env.js';
import { createMemoryScanModel, createMemoryUserModel, resetMemoryStore } from '../utils/memoryStore.js';

let fallbackEnabled = true;

export const connectDb = async () => {
  mongoose.set('strictQuery', true);

  try {
    await mongoose.connect(env.mongoUri);
    console.log('MongoDB connected');
    fallbackEnabled = false;
    resetMemoryStore();
  } catch (error) {
    console.warn('MongoDB unavailable, using in-memory data store for local development:', error.message);
    fallbackEnabled = true;
    resetMemoryStore();
  }
};

export const isFallbackMode = () => fallbackEnabled;

export const getUserModel = () => (fallbackEnabled ? createMemoryUserModel() : null);

export const getScanModel = () => (fallbackEnabled ? createMemoryScanModel() : null);
