import { Router } from 'express';
import { listPublicTestimonials, listTestimonials, createTestimonial, updateTestimonial, deleteTestimonial, testimonialSchema } from '../controllers/testimonialController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const r = Router();
r.get('/public', listPublicTestimonials);
r.get('/', protect, listTestimonials);
r.post('/', protect, validate(testimonialSchema), createTestimonial);
r.patch('/:id', protect, updateTestimonial);
r.delete('/:id', protect, deleteTestimonial);
export default r;
