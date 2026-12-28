import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Mail, Phone, Clock, MapPin, Ship, Plane, Snowflake, Warehouse, Anchor, Globe2 } from 'lucide-react'
import logoWhite from '../assets/shipal-logo-white.png'
import { COMPANY, OFFICES, SERVICES, REEFER, SOCIAL, CREDIT } from '../data/site.js'
import { MaskHeading } from './ui.jsx'
import { socialPath, WhatsAppIcon } from './Social.jsx'

const ease = [0.22, 1, 0.36, 1]
const base = import.meta.env.BASE_URL
const QUICK = [['Home', '/'], ['About', '/about'], ['Services', '/services'], ['Tariff', '/tariffs'], ['Cargo Tracking', '/tracking'], ['Careers', '/careers'], ['Contact Us', '/contact'], ['Get a Quote', '/quote']]
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } }
// Words that scroll in the band between the call-to-action and the footer.
const TICKER = [[Ship, 'Ocean Freight'], [Plane, 'Air Freight'], [Snowflake, 'Reefer Cargo'], [Warehouse, 'Warehousing'], [Anchor, 'Mumbai'], [Anchor, 'Delhi-NCR'], [Anchor, 'Chennai'], [Globe2, 'Bangkok'], [Ship, 'FCL & LCL'], [Globe2, 'Enabling Cargo Worldwide']]

function FLink({ to, children }) {
  return (
    <Link to={to} className="group inline-flex items-center gap-2 text-[15.5px] text-white/65 transition hover:text-white">
      <span className="h-px w-0 bg-sky transition-all duration-500 group-hover:w-4" />
      {children}
      <ArrowUpRight className="size-3.5 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
    </Link>
  )
}

function ColHead({ children }) {
  return (
    <div className="flex flex-col items-center lg:items-start">
      <h3 className="font-sans text-[13px] font-bold uppercase tracking-[.18em] text-white">{children}</h3>
      <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease, delay: 0.3 }} className="mt-2.5 block h-[3px] w-12 origin-left rounded-full bg-gradient-to-r from-sky to-white/60" />
    </div>
  )
}

/* Animated shipping lanes across the navy footer */
function Routes() {
  const lanes = [0, 1, 2, 3].map((i) => `M-50 ${200 + i * 160} C 320 ${80 + i * 140}, 760 ${420 + i * 80}, 1500 ${140 + i * 170}`)
  return (
    <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 1440 1000">
      {lanes.map((d, i) => (
        <path key={i} d={d} fill="none" stroke="#5fd0ff" strokeOpacity={0.22 - i * 0.04} strokeWidth="1.5" strokeDasharray="6 10" style={{ animation: `route-flow ${16 + i * 5}s linear infinite` }} />
      ))}
      {lanes.slice(0, 3).map((d, i) => (
        <circle key={i} r="3.5" fill="#5fd0ff"><animateMotion dur={`${10 + i * 4}s`} repeatCount="indefinite" path={d} /></circle>
      ))}
    </svg>
  )
}

export default function Footer() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const wordY = useTransform(scrollYProgress, [0.5, 1], ['40%', '0%'])
  const socials = SOCIAL.filter((x) => x.url)

  return (
    <footer ref={ref} className="relative overflow-hidden bg-white">
      {/* ---------- Call-to-action card ---------- */}
      <div className="container-x relative pt-14 sm:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease }}
          className="relative isolate overflow-hidden rounded-[32px] bg-gradient-to-br from-sky-600 via-navy to-navy-900 p-8 text-white shadow-[0_40px_80px_-30px_rgba(8,168,228,.55)] sm:p-14"
        >
          <div aria-hidden className="absolute inset-0 -z-10 opacity-30 [background-image:radial-gradient(rgba(255,255,255,.35)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_left,black,transparent_70%)]" />
          <div aria-hidden className="absolute -right-24 -top-24 -z-10 size-80 rounded-full border border-white/15" />
          <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
            <div className="text-center lg:text-left">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-sm font-semibold ring-1 ring-white/20"><span className="size-2 animate-pulse rounded-full bg-emerald-400" />{COMPANY.invite}</p>
              <MaskHeading className="mt-6 text-[40px] font-bold leading-[1.02] !text-white sm:text-6xl lg:text-7xl" lines={['Let’s move your cargo.']} />
              <p className="mx-auto mt-5 max-w-md text-lg text-white/85 lg:mx-0">Ocean, air and reefer freight — one partner from origin to destination.</p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                <Link to="/quote" className="group inline-flex min-h-14 items-center gap-3 rounded-full bg-white pl-7 pr-2 font-semibold text-navy shadow-xl">
                  Get a Quote
                  <span className="grid size-10 place-items-center rounded-full bg-sky text-white transition-transform duration-500 group-hover:rotate-45"><ArrowUpRight className="size-5" /></span>
                </Link>
                <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center gap-2 rounded-full border border-white/40 px-6 font-semibold transition hover:bg-white/10">
                  <WhatsAppIcon className="size-5" /> WhatsApp us
                </a>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <video className="aspect-[4/3] w-full rounded-2xl object-cover ring-4 ring-white/20" src={`${base}videos/port.mp4`} poster={`${base}images/portAerial-960.webp`} muted loop autoPlay playsInline preload="none" aria-hidden />
              <div className="absolute -bottom-5 -left-5 rounded-2xl bg-white px-5 py-3 text-navy shadow-xl">
                <p className="text-xs text-slate">Call our Mumbai office</p>
                <a href={`tel:${COMPANY.phoneHref}`} className="font-display text-lg font-bold">{COMPANY.phone}</a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ---------- Scrolling ticker band ---------- */}
      <div className="relative z-10 mt-16 -rotate-[1.2deg] bg-gradient-to-r from-navy via-sky-600 to-navy py-4 shadow-[0_20px_40px_-20px_rgba(8,26,61,.6)]" aria-hidden>
        <div className="flex w-max animate-[marquee_38s_linear_infinite]">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center">
              {TICKER.map(([I, t]) => (
                <span key={t + k} className="mx-6 inline-flex items-center gap-3 whitespace-nowrap font-display text-xl font-semibold uppercase tracking-wider text-white sm:text-2xl">
                  <I className="size-5 text-sky-200" />{t}<span className="ml-6 size-1.5 rounded-full bg-white/50" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ---------- Navy footer ---------- */}
      <div className="relative -mt-6 bg-gradient-to-b from-[#061a3d] via-navy-900 to-[#0a2f66] pt-20 text-white">
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:24px_24px]" />
        <div aria-hidden className="pointer-events-none absolute -left-40 top-20 size-[480px] rounded-full bg-sky/15 blur-[140px]" />
        <div aria-hidden className="pointer-events-none absolute -right-40 bottom-40 size-[420px] rounded-full bg-[#2f72c0]/25 blur-[140px]" />
        <Routes />

        <div className="container-x relative">
          {/* top row: logo + quick contact */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease }}
            className="flex flex-col items-center justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row">
            <div className="text-center lg:text-left">
              <img src={logoWhite} alt="Shipal" className="mx-auto h-11 w-auto lg:mx-0" loading="lazy" />
              <p className="mt-3 text-sm font-semibold uppercase tracking-[0.22em] text-sky">{COMPANY.tagline}</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                [Mail, COMPANY.email, `mailto:${COMPANY.email}`],
                [Phone, COMPANY.phone, `tel:${COMPANY.phoneHref}`],
                [WhatsAppIcon, COMPANY.mobile, COMPANY.whatsapp],
              ].map(([I, t, h]) => (
                <a key={h} href={h} target={h.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="group inline-flex items-center gap-3 rounded-full bg-white/[0.07] py-2 pl-2 pr-5 text-[15px] font-medium text-white ring-1 ring-white/15 backdrop-blur transition hover:bg-white/[0.14] hover:ring-sky/60">
                  <span className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-sky to-[#2f72c0] transition-transform duration-500 group-hover:rotate-12"><I className="size-4" /></span>{t}
                </a>
              ))}
            </div>
          </motion.div>

          {/* columns */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={{ show: { transition: { staggerChildren: 0.08 } } }}
            className="grid grid-cols-2 gap-x-6 gap-y-12 py-14 text-center lg:grid-cols-[1.25fr_.75fr_.85fr_1.7fr] lg:text-left"
          >
            <motion.div variants={item} className="col-span-2 lg:col-span-1">
              <ColHead>About Shipal</ColHead>
              <p className="mx-auto mt-5 max-w-sm text-[15.5px] leading-relaxed text-white/65 lg:mx-0">{COMPANY.description}</p>
              <p className="mt-4 text-xs leading-relaxed text-white/45">{COMPANY.upper}<br />CIN: {COMPANY.cin}</p>
              <p className="mt-4 inline-flex items-center gap-2 text-sm text-white/70"><Clock className="size-4 text-sky" />Mon – Sat: 9:45 AM – 6:30 PM · Sun: Closed</p>
              {socials.length > 0 && (
                <ul className="mt-6 flex flex-wrap justify-center gap-2.5 lg:justify-start">
                  {socials.map((x, k) => (
                    <motion.li key={x.id} initial={{ opacity: 0, y: 14, scale: 0.8 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, ease, delay: 0.2 + k * 0.08 }}>
                      <a href={x.url} target={x.url.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" aria-label={x.label} className="group relative grid size-11 place-items-center overflow-hidden rounded-full bg-white/[0.08] text-white ring-1 ring-white/15 transition duration-300 hover:-translate-y-1 hover:text-navy">
                        <span className="absolute inset-0 translate-y-full bg-gradient-to-br from-white to-sky-100 transition-transform duration-300 group-hover:translate-y-0" />
                        {x.id === 'whatsapp' ? <WhatsAppIcon className="relative size-[18px]" /> : <svg viewBox="0 0 24 24" className="relative size-[18px]" fill="currentColor" aria-hidden><path d={socialPath[x.id]} /></svg>}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              )}
            </motion.div>
            <motion.div variants={item}>
              <ColHead>Quick links</ColHead>
              <ul className="mt-5 space-y-3">{QUICK.map(([l, to]) => <li key={to}><FLink to={to}>{l}</FLink></li>)}</ul>
            </motion.div>
            <motion.div variants={item}>
              <ColHead>Services</ColHead>
              <ul className="mt-5 space-y-3">
                {SERVICES.map((s) => (
                  <li key={s.slug}>
                    <FLink to={`/services/${s.slug}`}>{s.title}{s.soon && <span className="rounded-full bg-sky/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sky">Soon</span>}</FLink>
                  </li>
                ))}
                <li><FLink to="/services">{REEFER.title}</FLink></li>
              </ul>
            </motion.div>
            <motion.div variants={item} className="col-span-2 lg:col-span-1">
              <ColHead>Our offices</ColHead>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {OFFICES.map((o) => { const OfficeTag = o.map ? 'a' : 'div'; return (
                  <li key={o.key}>
                    <OfficeTag {...(o.map ? { href: o.map, target: '_blank', rel: 'noopener noreferrer' } : {})} className={`group block h-full rounded-2xl bg-white/[0.05] p-4 text-left text-sm leading-relaxed ring-1 ring-white/10 transition duration-500 hover:-translate-y-1 hover:bg-white/[0.1] hover:ring-sky/50`}>
                      <p className="flex items-center gap-2 font-semibold text-white">
                        <span className="relative grid size-7 place-items-center rounded-full bg-sky/20 text-sky"><span className="absolute inset-0 animate-ping rounded-full bg-sky/20" /><MapPin className="relative size-3.5" /></span>
                        {o.city}<span className="ml-auto rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sky">{o.label.replace(' office', '').replace(' branch', '')}</span>
                      </p>
                      <p className="mt-2 text-white/60">{o.address}</p>
                      {o.phones[0] && <p className="mt-2 inline-flex items-center gap-1.5 font-medium text-white/85"><Phone className="size-3 text-sky" />{o.phones[0][0]}</p>}
                    </OfficeTag>
                  </li>
                )})}
              </ul>
            </motion.div>
          </motion.div>
        </div>

        {/* giant outlined wordmark with a light sweep */}
        <div className="relative select-none overflow-hidden" aria-hidden>
          <motion.p style={{ y: wordY }} className="flex justify-center whitespace-nowrap font-display text-[25vw] font-bold leading-[0.8] tracking-[-0.01em]">
            {'shipal'.split('').map((ch, i) => (
              <motion.span
                key={i}
                className="inline-block bg-[linear-gradient(100deg,rgba(255,255,255,.06)_30%,rgba(95,208,255,.55)_50%,rgba(255,255,255,.06)_70%)] bg-[length:300%_100%] bg-clip-text text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,.18)] [animation:footer-shine_7s_ease-in-out_infinite]"
                initial={{ y: '60%', opacity: 0, rotate: 8 }}
                whileInView={{ y: '0%', opacity: 1, rotate: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ type: 'spring', stiffness: 120, damping: 14, delay: i * 0.09 }}
              >
                {ch}
              </motion.span>
            ))}
          </motion.p>
        </div>

        <div className="relative border-t border-white/10 bg-[#04122e]/70 backdrop-blur">
          <div className="container-x flex flex-col items-center gap-3 pb-24 pt-5 text-center text-sm text-white/60 md:flex-row md:justify-between md:pb-5 md:pr-24 md:text-left">
            <p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
            <p className="flex flex-wrap items-center justify-center gap-x-1.5">
              Designed &amp; Developed By
              <a href={CREDIT.url} target="_blank" rel="noopener noreferrer" className="group relative inline-flex items-center gap-1 font-semibold text-white">
                <span className="relative">
                  {CREDIT.label}
                  <span className="absolute -bottom-0.5 left-0 h-[2px] w-full origin-right scale-x-0 bg-gradient-to-r from-sky to-white transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
                </span>
                <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}