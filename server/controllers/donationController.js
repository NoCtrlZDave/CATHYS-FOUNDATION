import { z } from 'zod';
import Donation from '../models/Donation.js';
import { asyncHandler } from '../middleware/error.js';

export const donationSchema = z.object({
  amount: z.coerce.number().positive(),
  currency: z.string().default('NGN'),
  fullName: z.string().optional(),
  email: z.string().email().optional().or(z.literal('')),
  anonymous: z.boolean().optional(),
  message: z.string().optional(),
});

export const initiateDonation = asyncHandler(async (req, res) => {
  const donation = await Donation.create({ ...req.body, status: 'initiated', provider: 'manual' });
  // No fake payment success. If a payment provider is configured later, return its authorization URL.
  const payLink = process.env.DONATION_PAYMENT_URL || '';
  res.status(201).json({
    message: 'Donation intent recorded. Complete payment using the official configured payment channel.',
    reference: donation.reference,
    authorizationUrl: payLink ? `${payLink}?ref=${donation.reference}&amount=${donation.amount}&currency=${donation.currency}` : null,
  });
});

export const listDonations = asyncHandler(async (req, res) => {
  const items = await Donation.find().sort({ createdAt: -1 });
  res.json(items);
});

export const updateDonation = asyncHandler(async (req, res) => {
  const item = await Donation.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json(item);
});
