import { Router } from 'express';
import { createVolunteer, listVolunteers, updateVolunteer, volunteerSchema } from '../controllers/volunteerController.js';
import { validate } from '../middleware/validate.js';
import { protect } from '../middleware/auth.js';
const r = Router();
r.post('/', validate(volunteerSchema), createVolunteer);
r.get('/', protect, listVolunteers);
r.patch('/:id', protect, updateVolunteer);
export default r;
