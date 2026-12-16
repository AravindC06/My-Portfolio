// Usage: npm run seed  — wipes and repopulates projects, experience and skills.
import 'dotenv/config';
import mongoose from 'mongoose';
import Project from './models/Project.js';
import Experience from './models/Experience.js';
import Skill from './models/Skill.js';
import { projects, experience, skills } from '../../client/src/data/content.js';

if (!process.env.MONGO_URI) {
  console.error('Set MONGO_URI in server/.env first');
  process.exit(1);
}

await mongoose.connect(process.env.MONGO_URI);
await Promise.all([Project.deleteMany({}), Experience.deleteMany({}), Skill.deleteMany({})]);
await Project.insertMany(projects);
await Experience.insertMany(experience);
await Skill.insertMany(skills);
console.log(`Seeded ${projects.length} projects, ${experience.length} roles, ${skills.length} skill groups`);
await mongoose.disconnect();
