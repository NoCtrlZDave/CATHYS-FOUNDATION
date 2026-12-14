import { z } from 'zod';
import EventRegistration from '../models/EventRegistration.js';
import ContactMessage from '../models/ContactMessage.js';
import { asyncHandler } from '../middleware/error.js';

export const registerForEvent = asyncHandler(async (req, res) => {
  const schema = z.object({ name: z.string().min(2), email: z.string().email(), phone: z.string().min(7), eventSlug: z.string().min(1), eventTitle: z.string().optional() });
  const data = schema.parse(req.body);
  const item = await EventRegistration.create(data);
  res.status(201).json({ message: 'Registration received', id: item._id });
});

export const listRegistrations = asyncHandler(async (req, res) => {
  const items = await EventRegistration.find().sort({ createdAt: -1 });
  res.json(items);
});

export const createContact = asyncHandler(async (req, res) => {
  const schema = z.object({ name: z.string().min(2), email: z.string().email(), phone: z.string().optional(), subject: z.string().min(2), message: z.string().min(10) });
  const data = schema.parse(req.body);
  const item = await ContactMessage.create(data);
  res.status(201).json({ message: 'Message received', id: item._id });
});

export const listContacts = asyncHandler(async (req, res) => {
  const items = await ContactMessage.find().sort({ createdAt: -1 });
  res.json(items);
});
