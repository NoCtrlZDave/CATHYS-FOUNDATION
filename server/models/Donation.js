import mongoose from 'mongoose';

const donationSchema = new mongoose.Schema({
  reference: { type: String, unique: true },
  fullName: String,
  email: String,
  amount: { type: Number, required: true },
  currency: { type: String, default: 'NGN' },
  anonymous: { type: Boolean, default: false },
  message: String,
  status: { type: String, enum: ['initiated', 'pending', 'verified', 'failed'], default: 'initiated' },
  provider: { type: String, default: 'manual' },
  providerRef: String,
}, { timestamps: true });

donationSchema.pre('save', function () {
  if (!this.reference) this.reference = 'DON-' + Date.now().toString().slice(-8) + Math.floor(Math.random()*90+10);
});

export default mongoose.model('Donation', donationSchema);
