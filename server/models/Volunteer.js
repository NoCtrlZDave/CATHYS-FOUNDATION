import mongoose from 'mongoose';

const volunteerSchema = new mongoose.Schema({
  reference: { type: String, unique: true },
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  location: { type: String, required: true },
  skills: { type: String, required: true },
  availability: { type: String, required: true },
  motivation: { type: String, required: true },
  status: { type: String, enum: ['new', 'contacted', 'active', 'archived'], default: 'new' },
  notes: String,
}, { timestamps: true });

volunteerSchema.pre('save', function () {
  if (!this.reference) this.reference = 'VOL-' + Date.now().toString().slice(-8) + Math.floor(Math.random()*90+10);
});

export default mongoose.model('Volunteer', volunteerSchema);
