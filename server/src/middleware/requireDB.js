import { dbReady } from '../config/db.js';

export function requireDB(_req, res, next) {
  if (!dbReady()) return res.status(503).json({ error: 'Database unavailable' });
  next();
}
