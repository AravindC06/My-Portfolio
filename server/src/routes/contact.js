import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { z } from 'zod';
import Message from '../models/Message.js';

const router = Router();

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Too many messages — please try again later.' },
});

const schema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(100),
  email: z.string().trim().email('Enter a valid email').max(200),
  message: z.string().trim().min(10, 'Message is a bit short').max(5000),
  website: z.string().max(0).optional(), // honeypot: must stay empty
});

router.post('/', limiter, async (req, res, next) => {
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid input' });
  }
  try {
    const { name, email, message } = parsed.data;
    await Message.create({ name, email, message });
    res.status(201).json({ ok: true });
  } catch (e) { next(e); }
});

export default router;
