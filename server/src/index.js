import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { connectDB, dbReady } from './config/db.js';
import { requireDB } from './middleware/requireDB.js';
import { requireAdmin } from './middleware/requireAdmin.js';
import contentRoutes from './routes/content.js';
import contactRoutes from './routes/contact.js';
import adminRoutes from './routes/admin.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.set('trust proxy', 1);
app.use(helmet());
app.use(cors({ origin: (process.env.CLIENT_URL || 'http://localhost:5173').split(',') }));
app.use(express.json({ limit: '100kb' }));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', db: dbReady() ? 'connected' : 'disconnected' });
});

app.use('/api', requireDB, contentRoutes);
app.use('/api/contact', requireDB, contactRoutes);
app.use('/api/admin', requireAdmin, requireDB, adminRoutes);

app.use('/api', (_req, res) => res.status(404).json({ error: 'Not found' }));

// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  if (err.name === 'ValidationError' || err.code === 11000) {
    return res.status(400).json({ error: err.message });
  }
  console.error(err);
  res.status(500).json({ error: 'Something went wrong' });
});

await connectDB(process.env.MONGO_URI);
app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`));
