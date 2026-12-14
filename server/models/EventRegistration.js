import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  eventSlug: { type: String, required: true },
  eventTitle: String,
}, { timestamps: true });
export default mongoose.model('EventRegistration', schema);
