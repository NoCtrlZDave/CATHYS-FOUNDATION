import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home/Home'
import About from './pages/About/About'
import Programmes from './pages/Programmes/Programmes'
import ProgrammeDetail from './pages/Programmes/ProgrammeDetail'
import Impact from './pages/Impact/Impact'
import SuccessStories from './pages/SuccessStories/SuccessStories'
import Events from './pages/Events/Events'
import GetInvolved from './pages/GetInvolved/GetInvolved'
import Contact from './pages/Contact/Contact'
import NotFound from './pages/NotFound/NotFound'
import AdminLogin from './admin/AdminLogin'
import AdminLayout from './admin/layout/AdminLayout'
import Dashboard from './admin/dashboard/Dashboard'
import AdminApplications from './admin/applications/AdminApplications'
import AdminVolunteers from './admin/volunteers/AdminVolunteers'
import AdminDonations from './admin/donations/AdminDonations'
import AdminProgrammes from './admin/programmes/AdminProgrammes'
import AdminEvents from './admin/events/AdminEvents'
import AdminSettings from './admin/settings/AdminSettings'
import AdminPartnerships from './admin/partnerships/AdminPartnerships'
import AdminTestimonials from './admin/testimonials/AdminTestimonials'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/programmes" element={<Programmes />} />
        <Route path="/programmes/:slug" element={<ProgrammeDetail />} />
        <Route path="/impact" element={<Impact />} />
        <Route path="/success-stories" element={<SuccessStories />} />
        <Route path="/events" element={<Events />} />
        <Route path="/get-involved" element={<GetInvolved />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="applications" element={<AdminApplications />} />
        <Route path="volunteers" element={<AdminVolunteers />} />
        <Route path="donations" element={<AdminDonations />} />
        <Route path="partnerships" element={<AdminPartnerships />} />
        <Route path="programmes" element={<AdminProgrammes />} />
        <Route path="events" element={<AdminEvents />} />
        <Route path="testimonials" element={<AdminTestimonials />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>
    </Routes>
  )
}


