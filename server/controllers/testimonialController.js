import { z } from 'zod';
import Testimonial from '../models/Testimonial.js';
import { asyncHandler } from '../middleware/error.js';

export const testimonialSchema = z.object({
  name: z.string().min(2),
  programme: z.string().optional(),
  location: z.string().optional(),
  image: z.string().url().optional().or(z.literal('')),
  quote: z.string().min(10),
  outcome: z.string().optional(),
  published: z.boolean().optional(),
  order: z.coerce.number().optional(),
});

export const listPublicTestimonials = asyncHandler(async (req, res) => {
  const items = await Testimonial.find({ published: { $ne: false } }).sort({ order: 1, createdAt: -1 });
  res.json(items);
});

export const listTestimonials = asyncHandler(async (req, res) => {
  const items = await Testimonial.find().sort({ order: 1, createdAt: -1 });
  res.json(items);
});

export const createTestimonial = asyncHandler(async (req, res) => {
  const item = await Testimonial.create(req.body);
  res.status(201).json(item);
});

export const updateTestimonial = asyncHandler(async (req, res) => {
  const item = await Testimonial.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json(item);
});

export const deleteTestimonial = asyncHandler(async (req, res) => {
  const item = await Testimonial.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json({ ok: true });
});
