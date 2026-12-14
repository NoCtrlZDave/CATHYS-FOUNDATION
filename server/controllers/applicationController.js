import { z } from 'zod';
import Application from '../models/Application.js';
import { asyncHandler } from '../middleware/error.js';

export const applicationSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  age: z.string().optional(),
  location: z.string().min(2),
  programme: z.string().min(1),
  reason: z.string().min(10),
  supportNeeds: z.string().optional(),
});

export const createApplication = asyncHandler(async (req, res) => {
  const app = await Application.create(req.body);
  res.status(201).json({ message: 'Application submitted', reference: app.reference, application: { id: app._id, reference: app.reference, status: app.status } });
});

export const listApplications = asyncHandler(async (req, res) => {
  const { status, q } = req.query;
  const filter = {};
  if (status) filter.status = status;
  if (q) filter.$or = [{ fullName: new RegExp(q, 'i') }, { email: new RegExp(q, 'i') }, { programme: new RegExp(q, 'i') }, { reference: new RegExp(q, 'i') }];
  const items = await Application.find(filter).sort({ createdAt: -1 });
  res.json(items);
});

export const updateApplication = asyncHandler(async (req, res) => {
  const item = await Application.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json(item);
});
