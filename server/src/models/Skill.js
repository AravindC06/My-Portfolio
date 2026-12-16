import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema({
  group: { type: String, required: true },
  items: [{ type: String }],
  order: { type: Number, default: 0 },
});

export default mongoose.model('Skill', skillSchema);
