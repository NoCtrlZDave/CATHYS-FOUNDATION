import { Router } from 'express';
import { login, me, seedAdmin, loginSchema } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
const r = Router();
r.post('/login', validate(loginSchema), login);
r.get('/me', protect, me);
r.post('/seed', seedAdmin); // only works when no admin exists
export default r;
