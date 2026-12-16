import { connectDB, dbReady } from '../config/db.js';

export async function requireDB(_req, res, next) {
  await connectDB();
  if (!dbReady()) return res.status(503).json({ error: 'Database unavailable' });
  next();
}
