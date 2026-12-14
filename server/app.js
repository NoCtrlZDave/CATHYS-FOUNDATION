import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import { rateLimit } from 'express-rate-limit';
import { errorHandler } from './middleware/error.js';
import authRoutes from './routes/auth.js';
import applicationRoutes from './routes/applications.js';
import volunteerRoutes from './routes/volunteers.js';
import donationRoutes from './routes/donations.js';
import partnershipRoutes from './routes/partnerships.js';
import miscRoutes from './routes/misc.js';
import statsRoutes from './routes/stats.js';
import testimonialRoutes from './routes/testimonials.js';

const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use(morgan('dev'));
app.use('/api/', rateLimit({ windowMs: 15 * 60 * 1000, max: 300 }));

app.get('/api/health', (req, res) => res.json({ ok: true, name: 'CATHYS Foundation API' }));

app.use('/api/auth', authRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/volunteers', volunteerRoutes);
app.use('/api/donations', donationRoutes);
app.use('/api/partnerships', partnershipRoutes);
app.use('/api', miscRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/testimonials', testimonialRoutes);

app.use(errorHandler);

export default app;

