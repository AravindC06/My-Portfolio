import { Router } from 'express';
import Project from '../models/Project.js';
import Message from '../models/Message.js';

const router = Router();

router.get('/messages', async (_req, res, next) => {
  try { res.json(await Message.find().sort({ createdAt: -1 }).lean()); } catch (e) { next(e); }
});

router.post('/projects', async (req, res, next) => {
  try { res.status(201).json(await Project.create(req.body)); } catch (e) { next(e); }
});

router.put('/projects/:slug', async (req, res, next) => {
  try {
    const p = await Project.findOneAndUpdate({ slug: req.params.slug }, req.body, {
      new: true, runValidators: true,
    });
    if (!p) return res.status(404).json({ error: 'Project not found' });
    res.json(p);
  } catch (e) { next(e); }
});

router.delete('/projects/:slug', async (req, res, next) => {
  try {
    const p = await Project.findOneAndDelete({ slug: req.params.slug });
    if (!p) return res.status(404).json({ error: 'Project not found' });
    res.status(204).end();
  } catch (e) { next(e); }
});

export default router;
