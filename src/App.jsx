import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import RootLayout from './layouts/RootLayout.jsx'
import Home from './pages/Home.jsx'
import ChatWidget from './components/ChatWidget.jsx'
import { WhatsAppIcon } from './components/Social.jsx'
import { COMPANY } from './data/site.js'

const About = lazy(() => import('./pages/About.jsx'))
const Services = lazy(() => import('./pages/Services.jsx'))
const ServiceDetail = lazy(() => import('./pages/ServiceDetail.jsx'))
const Tariffs = lazy(() => import('./pages/Tariffs.jsx'))
const Tracking = lazy(() => import('./pages/Tracking.jsx'))
const Careers = lazy(() => import('./pages/Careers.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))
const Quote = lazy(() => import('./pages/Quote.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

export default function App() {
  const location = useLocation()
  return (
    <MotionConfig reducedMotion="user">
      <RootLayout>
        <Suspense fallback={<div className="min-h-screen" />}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/custom-clearance" element={<Navigate to="/services" replace />} />
            <Route path="/services/customs-clearance" element={<Navigate to="/services" replace />} />
            <Route path="/services/road-transport" element={<Navigate to="/services" replace />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />
            <Route path="/tariffs" element={<Tariffs />} />
            <Route path="/tracking" element={<Tracking />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/quote" element={<Quote />} />
            {/* legacy shipal.in URLs */}
            <Route path="/ocean-freight" element={<Navigate to="/services/ocean-freight" replace />} />
            <Route path="/air-freight" element={<Navigate to="/services/air-freight" replace />} />
            <Route path="/road-transport" element={<Navigate to="/services" replace />} />
            <Route path="/custom-clearance" element={<Navigate to="/services" replace />} />
            <Route path="/warehousing" element={<Navigate to="/services/warehousing" replace />} />
            <Route path="/career" element={<Navigate to="/careers" replace />} />
            <Route path="/tariff" element={<Navigate to="/tariffs" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </RootLayout>
      <a
        href={COMPANY.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-[88px] right-4 z-[60] grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_14px_30px_-8px_rgb(37_211_102/.7)] ring-4 ring-white transition hover:scale-110 sm:bottom-[104px] sm:right-6"
      >
        <WhatsAppIcon className="size-7" />
      </a>
      <ChatWidget />
    </MotionConfig>
  )
}