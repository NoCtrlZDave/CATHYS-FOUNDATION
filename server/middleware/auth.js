import { verifyToken } from '../utils/token.js';
import Admin from '../models/Admin.js';

export const protect = async (req, res, next) => {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : req.cookies?.token;
    if (!token) return res.status(401).json({ message: 'Not authenticated' });
    const decoded = verifyToken(token);
    const admin = await Admin.findById(decoded.id).select('-password');
    if (!admin) return res.status(401).json({ message: 'Invalid session' });
    req.admin = admin;
    next();
  } catch (e) {
    return res.status(401).json({ message: 'Not authenticated' });
  }
};
