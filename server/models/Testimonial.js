import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  name: { type: String, required: true },
  programme: String,
  location: String,
  image: String,
  quote: { type: String, required: true },
  outcome: String,
  published: { type: Boolean, default: true },
  order: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model('Testimonial', schema);
