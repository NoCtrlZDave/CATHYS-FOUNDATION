import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  reference: { type: String, unique: true },
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  age: String,
  location: { type: String, required: true },
  programme: { type: String, required: true },
  reason: { type: String, required: true },
  supportNeeds: String,
  status: { type: String, enum: ['pending', 'approved', 'rejected', 'in_review'], default: 'pending' },
  notes: String,
}, { timestamps: true });

applicationSchema.pre('save', function () {
  if (!this.reference) this.reference = 'APP-' + Date.now().toString().slice(-8) + Math.floor(Math.random()*90+10);
});

export default mongoose.model('Application', applicationSchema);
