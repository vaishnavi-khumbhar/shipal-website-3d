import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Mail, Phone, Clock, MapPin, MessageCircle } from 'lucide-react'
import logo from '../assets/shipal-logo.png'
import { COMPANY, OFFICES, SERVICES, REEFER, SOCIAL, CREDIT } from '../data/site.js'
import { MaskHeading } from './ui.jsx'
import { socialPath, WhatsAppIcon } from './Social.jsx'

const ease = [0.22, 1, 0.36, 1]
const base = import.meta.env.BASE_URL
const QUICK = [['Home', '/'], ['About', '/about'], ['Services', '/services'], ['Tariff', '/tariffs'], ['Cargo Tracking', '/tracking'], ['Careers', '/careers'], ['Contact Us', '/contact'], ['Get a Quote', '/quote']]
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } }

function FLink({ to, children }) {
  return (
    <Link to={to} className="group inline-flex items-center gap-1.5 text-[16px] text-slate transition hover:text-navy">
      <span className="h-px w-0 bg-sky transition-all duration-500 group-hover:w-3" />
      {children}
    </Link>
  )
}

function ColHead({ children }) {
  return (
    <div className="flex flex-col items-center lg:items-start">
      <h3 className="font-sans text-[13px] font-bold uppercase tracking-[.16em] text-navy">{children}</h3>
      <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease, delay: 0.3 }} className="mt-2.5 block h-[3px] w-12 origin-left rounded-full bg-gradient-to-r from-navy to-sky" />
    </div>
  )
}

/* Animated route lines running across the footer background */
function Routes() {
  return (
    <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 1440 900">
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M-50 ${260 + i * 140} C 300 ${120 + i * 120}, 700 ${420 + i * 90}, 1500 ${180 + i * 150}`} fill="none" stroke="#08A8E4" strokeOpacity={0.2 - i * 0.05} strokeWidth="1.5" strokeDasharray="6 10" style={{ animation: `route-flow ${16 + i * 5}s linear infinite` }} />
      ))}
      <circle r="4" fill="#08A8E4"><animateMotion dur="11s" repeatCount="indefinite" path="M-50 260 C 300 120, 700 420, 1500 180" /></circle>
    </svg>
  )
}

export default function Footer() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const wordY = useTransform(scrollYProgress, [0.45, 1], ['45%', '0%'])
  const socials = SOCIAL.filter((x) => x.url)

  return (
    <footer ref={ref} className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#eef5fa_40%,#e3eef7_100%)]">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(60,65,131,.12)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,transparent,black_30%,black)]" />
      <Routes />

      {/* Blue CTA card */}
      <div className="container-x relative pt-14 sm:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease }}
          className="relative isolate overflow-hidden rounded-xl bg-gradient-to-br from-sky-600 via-navy to-navy-900 p-8 text-white shadow-[0_40px_80px_-30px_rgba(8,168,228,.55)] sm:p-14"
        >
          <div aria-hidden className="absolute inset-0 -z-10 opacity-30 [background-image:radial-gradient(rgba(255,255,255,.35)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_left,black,transparent_70%)]" />
          <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
            <div className="text-center lg:text-left">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-sm font-semibold">{COMPANY.invite}</p>
              <MaskHeading className="mt-6 text-[40px] font-bold leading-[1.02] !text-white sm:text-6xl lg:text-7xl" lines={['Let’s move your cargo.']} />
              <p className="mx-auto mt-5 max-w-md text-lg text-white/85 lg:mx-0">Ocean, air, road, customs and warehousing — one partner from origin to destination.</p>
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
              <video className="aspect-[4/3] w-full rounded-lg object-cover ring-4 ring-white/20" src={`${base}videos/port.mp4`} poster={`${base}images/portAerial-960.webp`} muted loop autoPlay playsInline preload="none" aria-hidden />
              <div className="absolute -bottom-5 -left-5 rounded-lg bg-white px-5 py-3 text-navy shadow-xl">
                <p className="text-xs text-slate">Call our Mumbai office</p>
                <a href={`tel:${COMPANY.phoneHref}`} className="font-display text-lg font-bold">{COMPANY.phone}</a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Links & offices */}
      <div className="container-x relative">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
          className="mt-8 grid grid-cols-2 gap-x-6 gap-y-12 rounded-xl border border-white bg-white/85 p-7 text-center shadow-[0_30px_70px_-35px_rgba(8,168,228,.5)] backdrop-blur-xl sm:p-12 lg:grid-cols-[1.3fr_.8fr_.9fr_1.6fr] lg:text-left"
        >
          <motion.div variants={item} className="col-span-2 lg:col-span-1">
            <img src={logo} alt="Shipal" className="mx-auto h-10 w-auto lg:mx-0" loading="lazy" />
            <p className="mx-auto mt-6 max-w-sm text-[16px] leading-relaxed text-slate lg:mx-0">{COMPANY.description}</p>
            <p className="mt-4 text-sm text-slate/80">{COMPANY.upper}<br />CIN: {COMPANY.cin}</p>
            <div className="mt-6 grid justify-items-center gap-2.5 text-sm lg:justify-items-start">
              <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2.5 font-medium text-ink hover:text-navy"><span className="grid size-8 place-items-center rounded-full bg-sky-50 text-navy"><Mail className="size-4" /></span>{COMPANY.email}</a>
              <span className="flex items-center gap-2.5 text-slate"><span className="grid size-8 place-items-center rounded-full bg-sky-50 text-navy"><Clock className="size-4" /></span>Mon – Sat: 9:45 AM – 6:30 PM · Sun: Closed</span>
            </div>
            {socials.length > 0 && (
              <div className="mt-7">
                <p className="text-xs font-semibold uppercase tracking-[.16em] text-slate/80">Follow us</p>
                <ul className="mt-3 flex flex-wrap justify-center gap-2.5 lg:justify-start">
                  {socials.map((x, k) => (
                    <motion.li key={x.id} initial={{ opacity: 0, y: 14, scale: 0.8 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, ease, delay: 0.2 + k * 0.08 }}>
                      <a href={x.url} target={x.url.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" aria-label={x.label} className="group relative grid size-11 place-items-center overflow-hidden rounded-full bg-gradient-to-br from-navy to-sky text-white ring-2 ring-white transition duration-300 hover:-translate-y-1 hover:text-navy">
                        <span className="absolute inset-0 translate-y-full bg-white transition-transform duration-300 group-hover:translate-y-0" />
                        {x.id === 'whatsapp' ? <WhatsAppIcon className="relative size-[18px]" /> : <svg viewBox="0 0 24 24" className="relative size-[18px]" fill="currentColor" aria-hidden><path d={socialPath[x.id]} /></svg>}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
          <motion.div variants={item}>
            <ColHead>Quick links</ColHead>
            <ul className="mt-5 space-y-3">{QUICK.map(([l, to]) => <li key={to}><FLink to={to}>{l}</FLink></li>)}</ul>
          </motion.div>
          <motion.div variants={item}>
            <ColHead>Services</ColHead>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((s) => <li key={s.slug}><FLink to={`/services/${s.slug}`}>{s.title}</FLink></li>)}
              <li><FLink to="/services">{REEFER.title}</FLink></li>
            </ul>
          </motion.div>
          <motion.div variants={item} className="col-span-2 lg:col-span-1">
            <ColHead>Our offices</ColHead>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {OFFICES.map((o) => (
                <li key={o.key}>
                  <div className="h-full rounded-lg border border-navy/10 bg-white p-4 text-sm leading-relaxed transition duration-500 hover:-translate-y-1 hover:border-sky/40 hover:shadow-lg">
                    <p className="flex items-center justify-center gap-1.5 font-semibold text-ink lg:justify-start"><MapPin className="size-3.5 text-navy" />{o.city} · {o.label}</p>
                    <p className="mt-1 text-slate">{o.address}</p>
                    {o.phones.map(([t, h]) => (
                      <a key={h} href={`tel:${h}`} className="mx-1.5 inline-flex items-center gap-1 whitespace-nowrap font-medium text-ink hover:text-navy lg:ml-0 lg:mr-3"><Phone className="size-3 text-navy" />{t}</a>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>

      {/* Giant wordmark */}
      <div className="relative mt-6 select-none overflow-hidden" aria-hidden>
        <motion.p style={{ y: wordY }} className="flex justify-center whitespace-nowrap font-display text-[26vw] font-bold leading-[0.82] tracking-[-0.01em]">
          {'shipal'.split('').map((ch, i) => (
            <motion.span
              key={i}
              className="inline-block bg-gradient-to-b from-navy/25 to-sky/5 bg-clip-text text-transparent"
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

      <div className="relative border-t border-white/70 bg-white/60 backdrop-blur">
        <div className="container-x flex flex-col items-center gap-3 pb-24 pt-5 text-center text-sm text-slate md:flex-row md:justify-between md:pb-5 md:pr-24 md:text-left">
          <p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
          <p className="flex flex-wrap items-center justify-center gap-x-1.5">
            Designed &amp; Developed By
            <a href={CREDIT.url} target="_blank" rel="noopener noreferrer" className="group relative inline-flex items-center gap-1 font-semibold text-navy">
              <span className="relative">
                {CREDIT.label}
                <span className="absolute -bottom-0.5 left-0 h-[2px] w-full origin-right scale-x-0 bg-gradient-to-r from-navy to-sky transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
              </span>
              <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
