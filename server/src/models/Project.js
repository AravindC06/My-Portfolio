import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: String, required: true, trim: true },
    tagline: { type: String, default: '' },
    description: { type: String, default: '' },
    role: { type: String, default: '' },
    year: { type: String, default: '' },
    stack: [{ type: String }],
    url: { type: String, default: '' },
    repo: { type: String, default: '' },
    image: { type: String, default: '' },
    accent: { type: String, default: '#e8a33d' },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Project', projectSchema);
