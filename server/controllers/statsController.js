import Application from '../models/Application.js';
import Volunteer from '../models/Volunteer.js';
import Donation from '../models/Donation.js';
import Partnership from '../models/Partnership.js';
import EventRegistration from '../models/EventRegistration.js';
import ContactMessage from '../models/ContactMessage.js';
import { asyncHandler } from '../middleware/error.js';

export const getStats = asyncHandler(async (req, res) => {
  const [applications, pendingApplications, approvedApplications, volunteers, donations, partnerships, eventRegistrations, messages] = await Promise.all([
    Application.countDocuments(),
    Application.countDocuments({ status: 'pending' }),
    Application.countDocuments({ status: 'approved' }),
    Volunteer.countDocuments(),
    Donation.countDocuments(),
    Partnership.countDocuments(),
    EventRegistration.countDocuments(),
    ContactMessage.countDocuments(),
  ]);
  const recentApplications = await Application.find().sort({ createdAt: -1 }).limit(5);
  const recentDonations = await Donation.find().sort({ createdAt: -1 }).limit(5);
  res.json({ stats: { applications, pendingApplications, approvedApplications, volunteers, donations, partnerships, eventRegistrations, messages }, recentApplications, recentDonations });
});
