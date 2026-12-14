import mongoose from 'mongoose';

const partnershipSchema = new mongoose.Schema({
  reference: { type: String, unique: true },
  organisationName: { type: String, required: true },
  contactPerson: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  category: { type: String, required: true },
  message: { type: String, required: true },
  status: { type: String, enum: ['new', 'reviewing', 'contacted', 'closed'], default: 'new' },
  notes: String,
}, { timestamps: true });

partnershipSchema.pre('save', function () {
  if (!this.reference) this.reference = 'PAR-' + Date.now().toString().slice(-8) + Math.floor(Math.random()*90+10);
});

export default mongoose.model('Partnership', partnershipSchema);
