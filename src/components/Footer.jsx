import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Mail, Phone, Clock, MapPin, Ship, Plane, Snowflake, Warehouse, Anchor, Globe2 } from 'lucide-react'
import logoWhite from '../assets/shipal-logo-white.png'
import { COMPANY, OFFICES, SERVICES, REEFER, SOCIAL, CREDIT } from '../data/site.js'
import { socialPath, WhatsAppIcon } from './Social.jsx'

const ease = [0.22, 1, 0.36, 1]
const base = import.meta.env.BASE_URL
const QUICK = [['Home', '/'], ['About', '/about'], ['Services', '/services'], ['Tariff', '/tariffs'], ['Cargo Tracking', '/tracking'], ['Careers', '/careers'], ['Contact Us', '/contact'], ['Get a Quote', '/quote']]
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } }
// Words that scroll in the band between the call-to-action and the footer.
const TICKER = [[Ship, 'Ocean Freight'], [Plane, 'Air Freight'], [Snowflake, 'Reefer Cargo'], [Warehouse, 'Warehousing'], [Anchor, 'Mumbai'], [Anchor, 'Delhi-NCR'], [Anchor, 'Chennai'], [Globe2, 'Bangkok'], [Ship, 'FCL & LCL'], [Globe2, 'Enabling Cargo Worldwide']]

function FLink({ to, children }) {
  return (
    <Link to={to} className="group inline-flex items-center gap-2 text-[16.5px] text-white/65 transition hover:text-white">
      <span className="h-px w-0 bg-sky transition-all duration-500 group-hover:w-4" />
      {children}
      <ArrowUpRight className="size-3.5 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
    </Link>
  )
}

function ColHead({ children }) {
  return (
    <div className="flex flex-col items-center lg:items-start">
      <h3 className="font-sans text-[14px] font-bold uppercase tracking-[.18em] text-white">{children}</h3>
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

// Call-to-action: a container ship sails across the ocean as you scroll, revealing the message behind it.
function ShipCta() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const shipX = useTransform(scrollYProgress, [0.05, 0.85], ['-75%', '110%'])
  const reveal = useTransform(scrollYProgress, [0.25, 0.65], ['inset(0 100% 0 0)', 'inset(0 0% 0 0)'])
  const fadeIn = useTransform(scrollYProgress, [0.4, 0.55], [0, 1])
  const riseIn = useTransform(scrollYProgress, [0.4, 0.55], [24, 0])
  return (
    <section ref={ref} aria-labelledby="ship-cta-title" className="relative isolate overflow-hidden rounded-[32px] bg-[#05305e] text-white shadow-[0_40px_80px_-35px_rgba(5,48,94,.7)]">
      {/* ocean: depth gradient, moving ripples and drifting light */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_30%_20%,#0b6fb8_0%,#06457f_45%,#04284f_100%)]" />
      <svg aria-hidden className="absolute inset-0 -z-10 h-full w-full opacity-60">
        <defs>
          <pattern id="sea-ripple" width="90" height="34" patternUnits="userSpaceOnUse">
            <path d="M0,17 q11,-8 22.5,0 t22.5,0 t22.5,0 t22.5,0" fill="none" stroke="rgba(255,255,255,.10)" strokeWidth="1.5" />
            <animateTransform attributeName="patternTransform" type="translate" from="0 0" to="-90 0" dur="7s" repeatCount="indefinite" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#sea-ripple)" />
      </svg>
      <motion.div aria-hidden className="absolute -left-20 top-10 -z-10 size-[420px] rounded-full bg-[#5fd0ff]/25 blur-[110px]" animate={{ x: [0, 260, 0] }} transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }} />

      <div className="px-6 pt-14 text-center sm:px-12 sm:pt-16">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#5fd0ff]">Ready when you are</p>
        <div className="relative mx-auto mt-4 w-fit">
          {/* faint outline, then the solid heading is revealed as the ship passes */}
          <p aria-hidden className="font-display text-[clamp(2.3rem,6vw,4.8rem)] font-semibold leading-none tracking-[-0.02em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,.35)]">Let’s move your cargo.</p>
          <motion.h2 id="ship-cta-title" style={{ clipPath: reveal }} className="absolute inset-0 m-0 font-display text-[clamp(2.3rem,6vw,4.8rem)] font-semibold leading-none tracking-[-0.02em] text-white">Let’s move your cargo.</motion.h2>
        </div>
      </div>

      {/* shipping lane */}
      <div className="relative mt-8 h-[110px] sm:mt-10 sm:h-[170px]">
        <motion.div style={{ left: shipX }} className="absolute top-1/2 w-[min(150vw,680px)] -translate-y-1/2">
          {/* foam wake behind the ship */}
          <svg aria-hidden viewBox="0 0 600 200" preserveAspectRatio="none" className="absolute right-[95%] top-1/2 h-[150%] w-[130%] -translate-y-1/2 overflow-visible">
            <defs>
              <linearGradient id="wake-g" x1="1" x2="0"><stop offset="0" stopColor="#fff" stopOpacity=".75" /><stop offset=".45" stopColor="#fff" stopOpacity=".22" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
              <filter id="wake-blur"><feGaussianBlur stdDeviation="5" /></filter>
            </defs>
            <polygon points="600,80 600,120 0,200 0,0" fill="url(#wake-g)" filter="url(#wake-blur)" opacity=".55" />
            <path d="M600,82 L0,6 M600,118 L0,194" stroke="url(#wake-g)" strokeWidth="5" fill="none" filter="url(#wake-blur)" />
          </svg>
          <motion.img
            src={`${base}images/ship-topview.webp`}
            srcSet={`${base}images/ship-topview-700.webp 700w, ${base}images/ship-topview.webp 1124w`}
            sizes="(min-width:640px) 680px, 150vw"
            alt="Shipal container ship at sea"
            loading="eager"
            decoding="async"
            animate={{ rotate: [-0.6, 0.6, -0.6], y: [0, -3, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-full drop-shadow-[0_18px_18px_rgba(0,0,0,.45)]"
          />
        </motion.div>
      </div>

      <motion.div style={{ opacity: fadeIn, y: riseIn }} className="relative flex flex-wrap items-center justify-center gap-3 px-6 pb-14 pt-8 sm:pb-16">
        <Link to="/quote" className="group inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-7 font-semibold text-navy shadow-xl transition hover:bg-sky hover:text-white">
          Get a quote <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:rotate-45" />
        </Link>
        <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-white/35 px-6 font-semibold text-white transition hover:bg-white/10">
          <WhatsAppIcon className="size-5 text-[#25D366]" /> WhatsApp us
        </a>
      </motion.div>
    </section>
  )
}

export default function Footer() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const wordY = useTransform(scrollYProgress, [0.5, 1], ['40%', '0%'])
  const socials = SOCIAL.filter((x) => x.url)

  return (
    <footer ref={ref} className="relative overflow-hidden bg-white">
      {/* ---------- Call-to-action: ship sailing across ---------- */}
      <div className="container-x relative pt-6 sm:pt-8">
        <ShipCta />
      </div>

      {/* ---------- Two crossing ticker bands ---------- */}
      <div className="relative z-10 mt-12 h-[130px] overflow-hidden sm:h-[170px]" aria-hidden>
        {/* back band: light, outlined words, moving right */}
        <div className="absolute left-[-5%] top-1/2 w-[110%] -translate-y-1/2 rotate-[2.5deg] border-y border-navy/10 bg-[#eef5fb] py-3">
          <div className="flex w-max animate-[marquee_46s_linear_infinite_reverse]">
            {[0, 1].map((k) => (
              <div key={k} className="flex shrink-0 items-center">
                {TICKER.map(([, t]) => (
                  <span key={t + k} className="mx-7 inline-flex items-center gap-7 whitespace-nowrap font-display text-lg font-semibold uppercase tracking-[0.12em] text-navy/45 sm:text-xl">
                    {t}<span className="text-sky">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        {/* front band: navy, white words with icons, moving left */}
        <div className="absolute left-[-5%] top-1/2 w-[110%] -translate-y-1/2 -rotate-[2.5deg] bg-gradient-to-r from-navy via-[#1d4a8f] to-navy py-3.5 shadow-[0_18px_40px_-18px_rgba(8,26,61,.7)]">
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky to-transparent" />
          <div className="flex w-max animate-[marquee_38s_linear_infinite]">
            {[0, 1].map((k) => (
              <div key={k} className="flex shrink-0 items-center">
                {TICKER.map(([I, t]) => (
                  <span key={t + k} className="mx-7 inline-flex items-center gap-3 whitespace-nowrap font-display text-lg font-semibold uppercase tracking-[0.12em] text-white sm:text-xl">
                    <span className="grid size-8 place-items-center rounded-full bg-white/10 ring-1 ring-white/15"><I className="size-4 text-sky" /></span>
                    {t}
                    <span className="ml-4 size-1.5 rotate-45 bg-sky" />
                  </span>
                ))}
              </div>
            ))}
          </div>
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
                [WhatsAppIcon, COMPANY.mobile, COMPANY.whatsapp],
              ].map(([I, t, h]) => (
                <a key={h} href={h} target={h.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="group inline-flex items-center gap-3 rounded-full bg-white/[0.07] py-2 pl-2 pr-5 text-[16px] font-medium text-white ring-1 ring-white/15 backdrop-blur transition hover:bg-white/[0.14] hover:ring-sky/60">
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
              <p className="mx-auto mt-5 max-w-sm text-[16.5px] leading-relaxed text-white/65 lg:mx-0">{COMPANY.description}</p>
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
                    <FLink to={`/services/${s.slug}`}>{s.title}{s.soon && <span className="rounded-full bg-sky/20 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-sky">Soon</span>}</FLink>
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
                        {o.city}<span className="ml-auto rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-sky">{o.label.replace(' office', '').replace(' branch', '')}</span>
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