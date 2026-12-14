import { z } from 'zod';
import Admin from '../models/Admin.js';
import { generateToken } from '../utils/token.js';
import { asyncHandler } from '../middleware/error.js';

export const loginSchema = z.object({ email: z.string().email(), password: z.string().min(6) });

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const admin = await Admin.findOne({ email });
  if (!admin || !(await admin.comparePassword(password))) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }
  const token = generateToken(admin._id, admin.role);
  res.json({ token, admin: { id: admin._id, name: admin.name, email: admin.email, role: admin.role } });
});

export const me = asyncHandler(async (req, res) => {
  res.json({ admin: req.admin });
});

export const seedAdmin = asyncHandler(async (req, res) => {
  const count = await Admin.countDocuments();
  if (count > 0) return res.status(400).json({ message: 'Admin already exists' });
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: 'name, email, password required' });
  const admin = await Admin.create({ name, email, password, role: 'superadmin' });
  res.status(201).json({ message: 'Admin created', id: admin._id });
});
