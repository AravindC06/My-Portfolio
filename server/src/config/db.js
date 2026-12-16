import mongoose from 'mongoose';

let pending = null;

/** Connects once and caches the promise — safe to call on every request (serverless). */
export function connectDB(uri = process.env.MONGO_URI) {
  if (!uri) return Promise.resolve(false);
  if (mongoose.connection.readyState === 1) return Promise.resolve(true);
  if (!pending) {
    pending = mongoose
      .connect(uri, { serverSelectionTimeoutMS: 5000 })
      .then(() => { console.log('MongoDB connected'); return true; })
      .catch((err) => {
        console.error('MongoDB connection failed:', err.message);
        pending = null;
        return false;
      });
  }
  return pending;
}

export const dbReady = () => mongoose.connection.readyState === 1;
