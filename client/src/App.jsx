import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'

const Home = lazy(() => import('./pages/Home/Home'))
const About = lazy(() => import('./pages/About/About'))
const Programmes = lazy(() => import('./pages/Programmes/Programmes'))
const ProgrammeDetail = lazy(() => import('./pages/Programmes/ProgrammeDetail'))
const Impact = lazy(() => import('./pages/Impact/Impact'))
const SuccessStories = lazy(() => import('./pages/SuccessStories/SuccessStories'))
const Events = lazy(() => import('./pages/Events/Events'))
const GetInvolved = lazy(() => import('./pages/GetInvolved/GetInvolved'))
const Contact = lazy(() => import('./pages/Contact/Contact'))
const NotFound = lazy(() => import('./pages/NotFound/NotFound'))
const AdminLogin = lazy(() => import('./admin/AdminLogin'))
const AdminLayout = lazy(() => import('./admin/layout/AdminLayout'))
const Dashboard = lazy(() => import('./admin/dashboard/Dashboard'))
const AdminApplications = lazy(() => import('./admin/applications/AdminApplications'))
const AdminVolunteers = lazy(() => import('./admin/volunteers/AdminVolunteers'))
const AdminDonations = lazy(() => import('./admin/donations/AdminDonations'))
const AdminProgrammes = lazy(() => import('./admin/programmes/AdminProgrammes'))
const AdminEvents = lazy(() => import('./admin/events/AdminEvents'))
const AdminSettings = lazy(() => import('./admin/settings/AdminSettings'))
const AdminPartnerships = lazy(() => import('./admin/partnerships/AdminPartnerships'))
const AdminTestimonials = lazy(() => import('./admin/testimonials/AdminTestimonials'))

function RouteFallback() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center bg-[#FBF8F3]" aria-label="Loading page">
      <div className="flex items-center gap-3 text-primary/70">
        <span className="h-2 w-2 rounded-full bg-gold animate-pulse" />
        <span className="text-[13px] tracking-[0.18em] uppercase font-medium">Loading</span>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <Suspense fallback={<RouteFallback />}>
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
    </Suspense>
  )
}
