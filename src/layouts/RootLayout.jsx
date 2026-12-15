import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import BackToTop from '../components/BackToTop.jsx'
import { useSmoothScroll, scrollToTop } from '../hooks/useSmoothScroll.js'
import { useReducedMotion } from '../hooks/useMedia.js'

export default function RootLayout({ children }) {
  const reduced = useReducedMotion()
  const { pathname } = useLocation()
  const first = useRef(true)
  useSmoothScroll(!reduced)

  useEffect(() => {
    scrollToTop(true)
    const t = setTimeout(() => ScrollTrigger.refresh(), 600)
    first.current = false
    return () => clearTimeout(t)
  }, [pathname])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-navy focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Navbar />
      {/* Route curtain: a brand-blue panel that sweeps away on each navigation */}
      {!reduced && (
        <motion.div
          key={pathname}
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[70] origin-top bg-navy-900"
          initial={{ scaleY: first.current ? 0 : 1 }}
          animate={{ scaleY: 0 }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1], delay: 0.05 }}
          style={{ transformOrigin: 'top' }}
        >
          <div className="absolute inset-x-0 bottom-0 h-1 bg-sky" />
        </motion.div>
      )}
      <motion.main
        id="main"
        key={pathname + '-main'}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
      >
        {children}
      </motion.main>
      <Footer />
      <BackToTop />
    </>
  )
}
