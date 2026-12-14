import { Router } from 'express';
import { registerForEvent, listRegistrations, createContact, listContacts } from '../controllers/miscController.js';
import { protect } from '../middleware/auth.js';
const r = Router();
r.post('/events/register', registerForEvent);
r.get('/events/registrations', protect, listRegistrations);
r.post('/contact', createContact);
r.get('/contact', protect, listContacts);
export default r;
