import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Menu, X, Phone, Mail } from 'lucide-react'
import logo from '../assets/shipal-logo.png'
import logoWhite from '../assets/shipal-logo-white.png'
import { NAV, SERVICES, COMPANY, SOCIAL } from '../data/site.js'
import { socialPath, WhatsAppIcon } from './Social.jsx'
import { getLenis } from '../hooks/useSmoothScroll.js'

const SOCIAL_HOVER = {
  instagram: 'hover:bg-gradient-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7]',
  facebook: 'hover:bg-[#1877f2]',
  google: 'hover:bg-white hover:text-[#4285f4]',
  x: 'hover:bg-black',
  linkedin: 'hover:bg-[#0a66c2]',
  youtube: 'hover:bg-[#ff0000]',
  whatsapp: 'hover:bg-[#25d366]',
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [svcOpen, setSvcOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => { setOpen(false); setSvcOpen(false) }, [pathname])

  useEffect(() => {
    const l = getLenis()
    if (open) { l?.stop(); document.body.style.overflow = 'hidden' }
    else { l?.start(); document.body.style.overflow = '' }
  }, [open])

  const renderItem = (n) =>
    n.to === '/services' ? (
      <li key={n.to} className="relative" onMouseEnter={() => setSvcOpen(true)} onMouseLeave={() => setSvcOpen(false)}>
        <NavItem to={n.to} label={n.label} />
        <AnimatePresence>
          {svcOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.25 }}
              className="absolute left-1/2 top-full z-10 w-[420px] -translate-x-1/2 pt-3"
            >
              <div className="grid grid-cols-1 gap-1 rounded-md border border-navy/10 bg-white p-2 shadow-2xl shadow-navy/15">
                {SERVICES.map((s) => (
                  <Link key={s.slug} to={`/services/${s.slug}`} className="group flex items-start gap-3 rounded-md p-3 transition hover:bg-sky-50">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sky-50 text-sky-600 transition group-hover:bg-sky group-hover:text-white">
                      <s.icon size={19} />
                    </span>
                    <span>
                      <span className="flex items-center gap-2 font-display font-semibold text-navy">{s.title}{s.soon && <span className="rounded-full bg-sky/15 px-2 py-0.5 text-[12px] font-semibold uppercase tracking-wider text-sky-600">Coming soon</span>}</span>
                      <span className="line-clamp-1 text-sm text-slate">{s.short}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </li>
    ) : (
      <li key={n.to}><NavItem to={n.to} label={n.label} /></li>
    )

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex flex-col items-center px-3 pt-3 sm:px-5 sm:pt-4">
        <motion.nav
          aria-label="Main"
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className={`w-full max-w-[1320px] border transition-all duration-500 ${scrolled ? 'rounded-full' : 'rounded-full lg:rounded-[28px]'} ${
            scrolled
              ? 'border-navy/10 bg-white/90 shadow-[0_14px_44px_-14px_rgba(8,26,61,.35)] backdrop-blur-xl'
              : 'border-white/70 bg-white/85 shadow-[0_18px_50px_-20px_rgba(8,26,61,.55)] backdrop-blur-xl'
          }`}
        >
          {/* ----- mobile / tablet: call · logo · menu ----- */}
          <div className="grid grid-cols-[1fr_auto_1fr] items-center px-2 py-2 sm:px-3 lg:hidden">
            <a href={`tel:${COMPANY.phoneHref}`} aria-label={`Call ${COMPANY.phone}`} className="grid h-11 w-11 place-items-center rounded-full bg-sky-50 text-navy"><Phone size={18} /></a>
            <Link to="/" aria-label="Shipal home"><img src={logo} alt="Shipal" width="140" height="38" className="h-8 w-auto sm:h-9" /></Link>
            <div className="flex items-center justify-end gap-2">
              <Link to="/quote" className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-navy to-sky-600 px-4 py-2.5 text-sm font-medium text-white sm:inline-flex">Get a quote<ArrowUpRight size={16} /></Link>
              <button type="button" onClick={() => setOpen(true)} className="grid h-11 w-11 place-items-center rounded-full bg-navy text-white" aria-label="Open menu" aria-expanded={open}><Menu size={20} /></button>
            </div>
          </div>

          {/* ----- desktop ----- */}
          <div className="hidden lg:block">
            <AnimatePresence mode="wait" initial={false}>
              {!scrolled ? (
                <motion.div key="full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                  {/* row 1: contact · centred logo · social + quote */}
                  <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-6 px-6 pt-2">
                    <div className="flex items-center gap-5 text-[14.5px] text-slate">
                      <a href={`tel:${COMPANY.phoneHref}`} className="group flex items-center gap-2 transition hover:text-navy"><span className="grid size-7 place-items-center rounded-full bg-sky-50 text-sky-600 transition group-hover:bg-sky group-hover:text-white"><Phone size={14} /></span>{COMPANY.phone}</a>
                      <a href={`mailto:${COMPANY.email}`} className="group hidden items-center gap-2 transition hover:text-navy xl:flex"><span className="grid size-7 place-items-center rounded-full bg-sky-50 text-sky-600 transition group-hover:bg-sky group-hover:text-white"><Mail size={14} /></span>{COMPANY.email}</a>
                    </div>
                    <Link to="/" aria-label="Shipal home" className="group relative grid place-items-center">
                      <span aria-hidden className="absolute -inset-x-6 -inset-y-2 rounded-full bg-[radial-gradient(closest-side,rgba(8,168,228,.18),transparent)] opacity-0 transition duration-500 group-hover:opacity-100" />
                      <img src={logo} alt="Shipal" width="180" height="48" className="relative h-10 w-auto transition-transform duration-500 group-hover:scale-105" />
                    </Link>
                    <div className="flex items-center justify-end gap-3">
                      <div className="flex items-center gap-1.5">
                        {SOCIAL.filter((x) => x.url).map((x) => (
                          <a key={x.id} href={x.url} target="_blank" rel="noopener noreferrer" aria-label={x.label} className={`grid size-7 place-items-center rounded-full bg-navy/[0.06] text-navy transition duration-300 hover:-translate-y-0.5 hover:text-white ${SOCIAL_HOVER[x.id] || 'hover:bg-sky'}`}>
                            {x.id === 'whatsapp' ? <WhatsAppIcon className="size-3.5" /> : <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor" aria-hidden><path d={socialPath[x.id]} /></svg>}
                          </a>
                        ))}
                      </div>
                      <QuoteButton />
                    </div>
                  </div>
                  {/* row 2: all links together, centred */}
                  <div className="mx-6 mt-2 flex justify-center border-t border-navy/10 py-0.5">
                    <ul className="flex items-center gap-1">{NAV.map(renderItem)}</ul>
                  </div>
                </motion.div>
              ) : (
                <motion.div key="compact" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="relative flex items-center justify-between gap-4 px-3 py-2 pl-7">
                  <span aria-hidden className="pointer-events-none absolute inset-x-10 bottom-0 h-px bg-gradient-to-r from-transparent via-sky/60 to-transparent" />
                  <Link to="/" aria-label="Shipal home" className="group shrink-0"><img src={logo} alt="Shipal" width="180" height="48" className="h-9 w-auto transition-transform duration-500 group-hover:scale-105" /></Link>
                  <ul className="flex items-center gap-0.5">{NAV.map(renderItem)}</ul>
                  <QuoteButton />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-navy-900 text-white lg:hidden"
            initial={{ clipPath: 'circle(0% at 92% 6%)' }}
            animate={{ clipPath: 'circle(150% at 92% 6%)' }}
            exit={{ clipPath: 'circle(0% at 92% 6%)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="flex items-center justify-between px-6 pt-6">
              <img src={logoWhite} alt="Shipal" className="h-7 w-auto" />
              <button onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full bg-white/10" aria-label="Close menu">
                <X size={20} />
              </button>
            </div>
            <nav className="mt-10 flex-1 overflow-y-auto px-6">
              {[...NAV, { to: '/quote', label: 'Get a quote' }].map((n, i) => (
                <motion.div key={n.to} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
                  <NavLink
                    to={n.to}
                    end={n.to === '/'}
                    className={({ isActive }) => `flex items-center justify-between border-b border-white/10 py-4 font-display text-4xl font-medium tracking-normal ${isActive ? 'text-sky' : 'text-white'}`}
                  >
                    {n.label}
                    <ArrowUpRight className="opacity-40" />
                  </NavLink>
                </motion.div>
              ))}
              <div className="mt-6 grid grid-cols-2 gap-2">
                {SERVICES.map((s) => (
                  <Link key={s.slug} to={`/services/${s.slug}`} className="rounded-md bg-white/5 px-4 py-3 text-sm text-white/80">
                    {s.title}{s.soon && <span className="mt-1 block text-[12px] font-semibold uppercase tracking-wider text-sky">Coming soon</span>}
                  </Link>
                ))}
              </div>
            </nav>
            <div className="space-y-2 px-6 pb-8 pt-4 text-sm text-white/70">
              <a href={`tel:${COMPANY.mobileHref}`} className="flex items-center gap-2"><Phone size={15} /> {COMPANY.mobile}</a>
              <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2"><Mail size={15} /> {COMPANY.email}</a>
              <div className="flex gap-2 pt-3">
                {SOCIAL.filter((x) => x.url).map((x) => (
                  <a key={x.id} href={x.url} target="_blank" rel="noopener noreferrer" aria-label={x.label} className={`grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/15 transition ${SOCIAL_HOVER[x.id] || 'hover:bg-sky'}`}>
                    {x.id === 'whatsapp' ? <WhatsAppIcon className="size-4" /> : <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden><path d={socialPath[x.id]} /></svg>}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function QuoteButton() {
  return (
    <Link to="/quote" className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-navy to-sky-600 px-5 py-2.5 text-[15px] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(8,120,200,.8)] transition hover:brightness-110">
      Get a quote
      <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </Link>
  )
}

function NavItem({ to, label }) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) =>
        `group relative block overflow-hidden whitespace-nowrap rounded-full px-2.5 py-1.5 text-[16px] xl:px-4 xl:text-[16.5px] font-semibold tracking-[-0.005em] transition-colors ${isActive ? 'bg-sky-50 text-navy' : 'text-ink/70 hover:text-navy'}`
      }
    >
      {({ isActive }) => (
        <>
          <span className="relative block h-[24px] overflow-hidden">
            <span className="block transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-full">{label}</span>
            <span className="absolute inset-0 block translate-y-full text-sky-600 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0">{label}</span>
          </span>
          {isActive && <motion.span layoutId="nav-dot" className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-sky" />}
        </>
      )}
    </NavLink>
  )
}