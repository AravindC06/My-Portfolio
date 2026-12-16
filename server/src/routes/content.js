import { Router } from 'express';
import Project from '../models/Project.js';
import Experience from '../models/Experience.js';
import Skill from '../models/Skill.js';

const router = Router();

router.get('/projects', async (_req, res, next) => {
  try {
    res.json(await Project.find().sort({ order: 1 }).lean());
  } catch (e) { next(e); }
});

router.get('/projects/:slug', async (req, res, next) => {
  try {
    const project = await Project.findOne({ slug: req.params.slug }).lean();
    if (!project) return res.status(404).json({ error: 'Project not found' });
    res.json(project);
  } catch (e) { next(e); }
});

router.get('/experience', async (_req, res, next) => {
  try {
    res.json(await Experience.find().sort({ order: 1 }).lean());
  } catch (e) { next(e); }
});

router.get('/skills', async (_req, res, next) => {
  try {
    res.json(await Skill.find().sort({ order: 1 }).lean());
  } catch (e) { next(e); }
});

export default router;
