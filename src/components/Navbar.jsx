import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Menu, X, Phone, Mail } from 'lucide-react'
import logo from '../assets/shipal-logo.png'
import logoWhite from '../assets/shipal-logo-white.png'
import { NAV, SERVICES, COMPANY, SOCIAL } from '../data/site.js'
import { socialPath, WhatsAppIcon } from './Social.jsx'
import { getLenis } from '../hooks/useSmoothScroll.js'

// Office telephone shown in the navbar "Call us" (WhatsApp number stays on the WhatsApp icon)
const TEL = { display: '022-4455 3345', href: '+912244553345' }

const SOCIAL_HOVER = {
  instagram: 'hover:bg-gradient-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7]',
  facebook: 'hover:bg-[#1877f2]',
  google: 'hover:bg-[#4285f4]', // Google blue with a white icon (was white on white)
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
      <header className="fixed inset-x-0 top-0 z-50 flex flex-col items-center px-3 pt-2 sm:px-5 lg:pt-1.5">
        <motion.nav
          aria-label="Main"
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className={`w-full max-w-[1320px] rounded-[22px] bg-[length:200%_100%] bg-gradient-to-r from-navy/40 via-sky/70 to-navy/40 p-px transition-shadow duration-500 animate-[nav-border_8s_linear_infinite] lg:rounded-[26px] ${
            scrolled ? 'shadow-[0_16px_40px_-16px_rgba(8,26,61,.45)]' : 'shadow-[0_24px_60px_-24px_rgba(8,26,61,.65)]'
          }`}
        >
          <div className="rounded-[21px] bg-white/95 backdrop-blur-xl lg:rounded-[25px]">
            {/* ----- mobile / tablet: call · logo · menu ----- */}
            <div className="grid grid-cols-[1fr_auto_1fr] items-center px-2.5 py-2 lg:hidden">
              <a href={`tel:${TEL.href}`} aria-label={`Call ${TEL.display}`} className="grid h-11 w-11 place-items-center rounded-2xl bg-sky-50 text-navy ring-1 ring-sky/20"><Phone size={18} /></a>
              <Link to="/" aria-label="Shipal home"><img src={logo} alt="Shipal" width="140" height="38" className="h-8 w-auto sm:h-9" /></Link>
              <div className="flex justify-end">
                <button type="button" onClick={() => setOpen(true)} className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-navy-900 to-sky-600 text-white shadow-glow" aria-label="Open menu" aria-expanded={open}><Menu size={20} /></button>
              </div>
            </div>

            {/* ----- desktop: contact · centred logo · social + quote, links below ----- */}
            <div className="hidden lg:block">
              <div className={`grid grid-cols-[1fr_auto_1fr] items-center gap-6 px-5 transition-all duration-500 ${scrolled ? 'pt-1' : 'pt-1.5'}`}>
                <div className="flex items-center gap-5 text-[13.5px] font-semibold text-navy-900">
                  <a href={`tel:${TEL.href}`} className="group flex items-center gap-2.5 transition hover:text-sky-600">
                    <span className="grid size-8 place-items-center rounded-xl bg-sky-50 text-sky-600 ring-1 ring-sky/20 transition duration-300 group-hover:bg-sky group-hover:text-white group-hover:ring-sky"><Phone size={15} /></span>
                    <span className="leading-tight"><span className="block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-slate">Call us</span>{TEL.display}</span>
                  </a>
                  <span aria-hidden className="hidden h-7 w-px bg-navy/10 xl:block" />
                  <a href={`mailto:${COMPANY.email}`} className="group hidden items-center gap-2.5 transition hover:text-sky-600 xl:flex">
                    <span className="grid size-8 place-items-center rounded-xl bg-sky-50 text-sky-600 ring-1 ring-sky/20 transition duration-300 group-hover:bg-sky group-hover:text-white group-hover:ring-sky"><Mail size={15} /></span>
                    <span className="leading-tight"><span className="block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-slate">Email us</span>{COMPANY.email}</span>
                  </a>
                </div>
                <Link to="/" aria-label="Shipal home" className="group grid place-items-center">
                  <img src={logo} alt="Shipal" width="180" height="48" className={`w-auto transition-all duration-500 group-hover:scale-105 ${scrolled ? 'h-7' : 'h-9'}`} />
                </Link>
                <div className="flex items-center justify-end gap-3">
                  <div className="flex items-center gap-1.5">
                    {SOCIAL.filter((x) => x.url).map((x) => (
                      <a key={x.id} href={x.url} target="_blank" rel="noopener noreferrer" aria-label={x.label} className={`grid size-8 place-items-center rounded-xl bg-sky-50 text-navy ring-1 ring-sky/20 transition duration-300 hover:-translate-y-0.5 hover:text-white hover:shadow-[0_8px_18px_-8px_rgba(8,26,61,.6)] hover:ring-transparent ${SOCIAL_HOVER[x.id] || 'hover:bg-sky'}`}>
                        {x.id === 'whatsapp' ? <WhatsAppIcon className="size-3.5" /> : <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor" aria-hidden><path d={socialPath[x.id]} /></svg>}
                      </a>
                    ))}
                  </div>
                  <QuoteButton />
                </div>
              </div>
              {/* all links together in a soft white → light-navy bar, centred */}
              <div className={`flex justify-center px-2 pb-1.5 transition-all duration-500 ${scrolled ? 'pt-1' : 'pt-1.5'}`}>
                <ul className="relative flex w-full items-center justify-center gap-1 overflow-hidden rounded-full bg-gradient-to-r from-[#d9e2f5] via-white to-[#d9e2f5] p-1 ring-1 ring-navy/10 shadow-[inset_0_1px_0_rgba(255,255,255,.9)] xl:gap-2">
                  {/* soft light sweep across the bar */}
                  <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/4 w-1/4 animate-[topbar-shine_10s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/80 to-transparent" />
                  {NAV.map(renderItem)}
                </ul>
              </div>
            </div>
          </div>
        </motion.nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[100] flex flex-col bg-navy-900 text-white lg:hidden"
            initial={{ clipPath: 'circle(0% at 92% 6%)' }}
            animate={{ clipPath: 'circle(150% at 92% 6%)' }}
            exit={{ clipPath: 'circle(0% at 92% 6%)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="grid grid-cols-[1fr_auto_1fr] items-center px-5 pt-5">
              <span />
              <img src={logoWhite} alt="Shipal" className="h-8 w-auto" />
              <button onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center justify-self-end rounded-2xl bg-white/10 ring-1 ring-white/15" aria-label="Close menu">
                <X size={20} />
              </button>
            </div>
            <nav className="mt-6 flex-1 overflow-y-auto px-5">
              {NAV.map((n, i) => (
                <motion.div key={n.to} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 + i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
                  <NavLink
                    to={n.to}
                    end={n.to === '/'}
                    className={({ isActive }) => `mb-2 flex items-center justify-between rounded-2xl px-5 py-3.5 font-display text-xl font-bold ${isActive ? 'bg-gradient-to-r from-sky-600 to-sky text-white' : 'bg-white/[0.06] text-white ring-1 ring-white/10'}`}
                  >
                    {n.label}
                    <ArrowUpRight size={20} className="opacity-60" />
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
            <div className="space-y-2 border-t border-white/10 px-5 pb-6 pt-4 text-sm text-white/70">
              <Link to="/quote" className="mb-3 flex items-center justify-center gap-2 rounded-full bg-white py-3.5 text-base font-bold text-navy">Get a quote<ArrowUpRight size={18} /></Link>
              <a href={`tel:${TEL.href}`} className="flex items-center gap-2"><Phone size={15} /> {TEL.display}</a>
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
    <Link to="/quote" className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-navy to-sky-600 px-4 py-1.5 text-[14px] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(8,120,200,.8)] transition hover:brightness-110">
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
        `group/nav relative block whitespace-nowrap rounded-full px-4 py-1.5 text-[14.5px] font-semibold transition-colors xl:px-5 xl:text-[15px] ${isActive ? 'text-white' : 'text-navy hover:bg-navy/[0.07]'}`
      }
    >
      {({ isActive }) => (
        <>
          {/* sliding highlight behind the current page */}
          {isActive && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-gradient-to-r from-navy to-[#2f4fa3] shadow-[0_6px_16px_-6px_rgba(30,35,88,.7),inset_0_1px_0_rgba(255,255,255,.25)]" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
          <span className="relative">{label}</span>
          {/* small sky line grows under the link on hover */}
          {!isActive && <span aria-hidden className="absolute inset-x-4 bottom-0.5 h-[2px] origin-center scale-x-0 rounded-full bg-sky transition-transform duration-300 group-hover/nav:scale-x-100 xl:inset-x-5" />}
        </>
      )}
    </NavLink>
  )
}