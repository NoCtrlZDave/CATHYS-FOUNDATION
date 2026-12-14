import { Router } from 'express';
import { createApplication, listApplications, updateApplication, applicationSchema } from '../controllers/applicationController.js';
import { validate } from '../middleware/validate.js';
import { protect } from '../middleware/auth.js';
const r = Router();
r.post('/', validate(applicationSchema), createApplication);
r.get('/', protect, listApplications);
r.patch('/:id', protect, updateApplication);
export default r;
