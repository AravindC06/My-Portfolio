// Local / long-running server entry. On Vercel, /api/index.js imports app.js instead.
import 'dotenv/config';
import app from './app.js';
import { connectDB } from './config/db.js';

const PORT = process.env.PORT || 5000;

if (!process.env.MONGO_URI) console.warn('MONGO_URI not set — data routes will return 503');
await connectDB();
app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`));
