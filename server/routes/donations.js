import { Router } from 'express';
import { initiateDonation, listDonations, updateDonation, donationSchema } from '../controllers/donationController.js';
import { validate } from '../middleware/validate.js';
import { protect } from '../middleware/auth.js';
const r = Router();
r.post('/initiate', validate(donationSchema), initiateDonation);
r.get('/', protect, listDonations);
r.patch('/:id', protect, updateDonation);
export default r;
