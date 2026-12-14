import { Router } from 'express';
import { createPartnership, listPartnerships, updatePartnership, partnershipSchema } from '../controllers/partnershipController.js';
import { validate } from '../middleware/validate.js';
import { protect } from '../middleware/auth.js';
const r = Router();
r.post('/', validate(partnershipSchema), createPartnership);
r.get('/', protect, listPartnerships);
r.patch('/:id', protect, updatePartnership);
export default r;
