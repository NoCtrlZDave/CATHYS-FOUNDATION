import { z } from 'zod';
import Partnership from '../models/Partnership.js';
import { asyncHandler } from '../middleware/error.js';

export const partnershipSchema = z.object({
  organisationName: z.string().min(2),
  contactPerson: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  category: z.string().min(1),
  message: z.string().min(10),
});

export const createPartnership = asyncHandler(async (req, res) => {
  const item = await Partnership.create(req.body);
  res.status(201).json({ message: 'Partnership request received', reference: item.reference });
});
export const listPartnerships = asyncHandler(async (req, res) => {
  const items = await Partnership.find().sort({ createdAt: -1 });
  res.json(items);
});
export const updatePartnership = asyncHandler(async (req, res) => {
  const item = await Partnership.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json(item);
});
