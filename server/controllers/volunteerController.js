import { z } from 'zod';
import Volunteer from '../models/Volunteer.js';
import { asyncHandler } from '../middleware/error.js';

export const volunteerSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  location: z.string().min(2),
  skills: z.string().min(2),
  availability: z.string().min(2),
  motivation: z.string().min(10),
});

export const createVolunteer = asyncHandler(async (req, res) => {
  const v = await Volunteer.create(req.body);
  res.status(201).json({ message: 'Volunteer registration received', reference: v.reference });
});
export const listVolunteers = asyncHandler(async (req, res) => {
  const items = await Volunteer.find().sort({ createdAt: -1 });
  res.json(items);
});
export const updateVolunteer = asyncHandler(async (req, res) => {
  const item = await Volunteer.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json(item);
});
