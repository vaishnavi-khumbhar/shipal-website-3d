import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Anchor, Award, Cpu, ShieldCheck, Handshake, Mountain, Globe2, Leaf, Eye, Ship, MapPin, Quote, ArrowUpRight, CalendarDays, FileText, Headphones, Building2, Star } from 'lucide-react'
import { SocialIcon } from '../components/Social.jsx'
import { Seo, PageHero, Reveal, MaskHeading, Img, TiltCard, Button, CtaBand, Video, breadcrumbLd } from '../components/ui.jsx'
import { IMG, VALUES, OFFICES, ABOUT, STORY, DIRECTOR } from '../data/site.js'

const V_ICONS = { Award, Cpu, ShieldCheck, Handshake, Mountain }
const HL_ICONS = [Globe2, Cpu, Leaf]

// "Worldwide Service" card: HD aerial photo of a loaded container ship on deep blue sea (local file).
const WORLDWIDE_IMG = { ...IMG.ocean, px: undefined, alt: 'Aerial view of a container ship sailing across the deep blue sea' }

const ease = [0.22, 1, 0.36, 1]
const BASE = import.meta.env.BASE_URL

/* ---------- Meet our Director ----------
   Photo in a clean framed box with the name below. Photo: public/images/director.jpeg
   (initials show if it is missing). */
function DirectorPortrait() {
  const [failed, setFailed] = useState(false)
  const initials = DIRECTOR.name.split(' ').map((w) => w[0]).join('')
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 1, ease }}
      className="mx-auto w-full max-w-[400px]"
    >
      <div className="overflow-hidden rounded-3xl bg-white p-3 shadow-[0_40px_80px_-40px_rgba(8,26,61,.5)] ring-1 ring-navy/10">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-sky-50">
          {!failed ? (
            <img
              src={`${BASE}${DIRECTOR.photo}`}
              alt={`${DIRECTOR.name}, ${DIRECTOR.role}`}
              loading="lazy"
              onError={() => setFailed(true)}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <span className="absolute inset-0 grid place-items-center font-display text-[90px] font-bold text-navy/80">{initials}</span>
          )}
        </div>
        <div className="flex items-center justify-between gap-3 px-3 pb-2 pt-4">
          <div>
            <p className="font-display text-xl font-bold leading-tight text-navy">{DIRECTOR.name}</p>
            <p className="text-sm font-medium text-sky-600">Founder &amp; Director</p>
          </div>
          <a href={DIRECTOR.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${DIRECTOR.name} on LinkedIn`} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#0a66c2] text-white transition hover:scale-110">
            <SocialIcon id="linkedin" className="size-4" />
          </a>
        </div>
      </div>
    </motion.div>
  )
}

function DirectorSection() {
  return (
    <section className="relative overflow-hidden pb-20 pt-6 sm:pb-28 sm:pt-8">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_70%,transparent)]">
        <div className="dotgrid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      </div>
      {/* divider between the hero and the director */}
      <div aria-hidden className="container-x mb-10 sm:mb-14">
        <div className="flex items-center gap-4">
          <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, ease }} className="h-px flex-1 origin-right bg-gradient-to-r from-transparent via-navy/25 to-navy/40" />
          <motion.span initial={{ opacity: 0, scale: 0.5, rotate: -90 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.4, ease }} className="relative grid size-12 place-items-center rounded-full bg-white text-navy shadow-[0_12px_30px_-12px_rgba(8,26,61,.5)] ring-1 ring-navy/10">
            <span className="absolute inset-[-6px] rounded-full border border-dashed border-sky/50 animate-[spin_16s_linear_infinite]" />
            <Anchor size={20} />
          </motion.span>
          <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, ease }} className="h-px flex-1 origin-left bg-gradient-to-l from-transparent via-navy/25 to-navy/40" />
        </div>
      </div>
      <div className="container-x">
        <div className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-16 lg:gap-y-0">
          {/* 1. Heading (first on mobile) */}
          <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:self-end">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-navy px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-sky">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sky" /> Meet our Director
              </span>
            </Reveal>
            <MaskHeading
              className="mt-6 text-[clamp(2.4rem,5vw,4.4rem)] font-bold leading-[1] tracking-[-0.02em]"
              lines={[<span key="n" className="text-navy">{DIRECTOR.name}</span>]}
            />
            <motion.span aria-hidden initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, ease, delay: 0.3 }} className="mt-5 block h-[4px] w-24 origin-left rounded-full bg-gradient-to-r from-navy to-sky" />
          </div>

          {/* 2. Image */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-center">
            <DirectorPortrait />
          </div>

          {/* 3. Content */}
          <div className="lg:col-span-7 lg:col-start-6 lg:row-start-2 lg:self-start">
            <Reveal delay={0.15}><p className="font-display text-[clamp(1.3rem,2.2vw,1.9rem)] font-semibold leading-snug text-navy lg:mt-5">{DIRECTOR.heading}</p></Reveal>
            <div className="mt-6 space-y-4">
              {DIRECTOR.paragraphs.map((p, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.9, ease, delay: 0.2 + i * 0.12 }}
                  className="text-[18px] leading-relaxed text-slate"
                >
                  {p}
                </motion.p>
              ))}
            </div>
            <Reveal delay={0.3}>
              <figure className="relative mt-8 overflow-hidden rounded-2xl bg-gradient-to-br from-[#061a3d] via-navy to-[#0b3a78] p-6 text-white shadow-[0_30px_60px_-30px_rgba(8,26,61,.7)] sm:p-8">
                <Quote size={44} className="absolute right-6 top-5 text-sky/30" />
                <p className="relative text-sm font-semibold uppercase tracking-[0.18em] text-sky">His belief</p>
                <blockquote className="relative mt-3 font-display text-[clamp(1.3rem,2.2vw,1.8rem)] font-semibold leading-snug">
                  Logistics should be accessible, dependable and available <span className="text-sky">Anytime, Anywhere.</span>
                </blockquote>
                <figcaption className="relative mt-4 text-sm text-white/70">— {DIRECTOR.name}, {DIRECTOR.role}</figcaption>
              </figure>
            </Reveal>
            <Reveal delay={0.35} className="mt-8">
              <a
                href={DIRECTOR.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-[#0a66c2] py-2 pl-2 pr-5 font-medium text-white shadow-lg shadow-[#0a66c2]/30 transition hover:-translate-y-0.5 hover:bg-[#004182]"
              >
                <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-[#0a66c2]"><SocialIcon id="linkedin" className="size-4" /></span>
                Connect on LinkedIn
                <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Team photo ----------
   The photo opens up from a framed card to full width as you scroll, with a slow zoom. */
const TEAM_ROLES = [[Ship, 'Operations'], [FileText, 'Documentation'], [ShieldCheck, 'Customs'], [Headphones, 'Customer service']]
function TeamSection() {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const clip = useTransform(scrollYProgress, [0, 1], ['inset(0% 8% 0% 8% round 36px)', 'inset(0% 0% 0% 0% round 24px)'])
  const scale = useTransform(scrollYProgress, [0, 1], [1.18, 1])
  return (
    <section className="pb-6 pt-6 sm:pt-10">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal><span className="eyebrow justify-center">Our team</span></Reveal>
          <MaskHeading className="display-lg mt-5" lines={['The people behind', 'every shipment.']} />
          <motion.span aria-hidden initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, ease, delay: 0.3 }} className="mx-auto mt-6 block h-[4px] w-24 rounded-full bg-gradient-to-r from-navy to-sky" />
          <Reveal delay={0.15}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate">
              One team across operations, documentation, customs and customer service, working together to keep your cargo moving and you informed at every step.
            </p>
          </Reveal>
        </div>
      </div>

      <div ref={ref} className="mx-auto mt-12 max-w-[1440px] px-3 sm:px-6">
        <motion.figure style={reduced ? {} : { clipPath: clip }} className="group relative overflow-hidden rounded-3xl shadow-[0_50px_100px_-50px_rgba(8,26,61,.6)]">
          <div className="aspect-[4/3] overflow-hidden sm:aspect-[16/10] lg:aspect-[16/8]">
            <motion.img
              style={reduced ? {} : { scale }}
              src={`${BASE}images/shipal-team-1920.webp`}
              srcSet={`${BASE}images/shipal-team-960.webp 960w, ${BASE}images/shipal-team-1920.webp 1920w`}
              sizes="100vw"
              alt="The Shipal Line India team at our Mumbai office"
              loading="lazy"
              onError={(e) => { e.currentTarget.srcset = ''; e.currentTarget.src = `${BASE}images/shipal-team.jpeg` }}
              className="h-full w-full object-cover object-[50%_62%]"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-t from-[#061a3d]/90 via-[#061a3d]/10 to-transparent sm:block" />
          {/* light sweep */}
          <div aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 animate-[topbar-shine_9s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/15 to-transparent" />
          <figcaption className="relative bg-navy p-6 sm:absolute sm:inset-x-0 sm:bottom-0 sm:bg-transparent sm:p-10">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky">Shipal Line India Pvt Ltd</p>
                <p className="mt-2 font-display text-[clamp(1.7rem,3.2vw,3rem)] font-bold leading-tight text-white">One team. Your cargo.</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {TEAM_ROLES.map(([I, l], i) => (
                    <motion.span
                      key={l}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.1, duration: 0.6, ease }}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-sm font-medium text-white ring-1 ring-white/25 backdrop-blur-md"
                    >
                      <I size={14} className="text-sky" /> {l}
                    </motion.span>
                  ))}
                </div>
              </div>
              <Button to="/careers" variant="outlineLight" className="backdrop-blur-sm">Join our team</Button>
            </div>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  )
}

/* ---------- About hero ----------
   Text on the left; on the right a navy "global network" card: animated routes from Mumbai
   to Shipal's markets, floating info chips and a stats strip. */
const ROUTES = [
  { name: 'USA', x: 70, y: 120, c: [130, 40] },
  { name: 'Europe', x: 205, y: 70, c: [205, 110] },
  { name: 'Thailand', x: 420, y: 150, c: [330, 120] },
  { name: 'Vietnam', x: 505, y: 95, c: [370, 60] },
  { name: 'Malaysia', x: 470, y: 280, c: [360, 300] },
]
const HUB = { x: 250, y: 215 }
// Which visual the About hero shows on the right: 'ticket' (cargo pass), 'collage' (photo collage + ship) or 'network' (route map).
const HERO_STYLE = 'collage'
const HERO_STATS = [['2021', 'Founded'], ['4', 'Offices'], ['5+', 'Global markets']]

function NetworkCard({ reduced }) {
  return (
        <motion.div
          initial={{ opacity: 0, y: 40, rotateY: -12 }}
          animate={{ opacity: 1, y: 0, rotateY: 0 }}
          transition={{ duration: 1.1, delay: 0.4, ease }}
          style={{ transformPerspective: 1200 }}
          className="relative mx-2 sm:mx-6 lg:mx-0"
        >
          <div aria-hidden className="absolute -inset-3 -z-10 rounded-[2.4rem] bg-gradient-to-br from-sky/30 via-transparent to-navy/20 blur-xl" />
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0a1f4d] via-navy to-[#2f4fa3] p-5 text-white shadow-[0_40px_90px_-40px_rgba(8,26,61,.8)] ring-1 ring-white/10 sm:p-7">
            <div aria-hidden className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,.22)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
            <div className="relative flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-sky">Global network</span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium ring-1 ring-white/15">
                <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" /><span className="relative inline-flex size-2 rounded-full bg-emerald-400" /></span>
                Sea &amp; Air
              </span>
            </div>

            {/* route map */}
            <svg viewBox="0 0 580 340" className="relative mt-2 w-full" aria-label="Routes from Mumbai to the USA, Europe, Thailand, Vietnam and Malaysia">
              <defs>
                <linearGradient id="ah-route" x1="0" x2="1"><stop offset="0" stopColor="#38bdf8" /><stop offset="1" stopColor="#ffffff" /></linearGradient>
              </defs>
              {ROUTES.map((r, i) => {
                const d = `M${HUB.x},${HUB.y} Q${r.c[0]},${r.c[1]} ${r.x},${r.y}`
                return (
                  <g key={r.name}>
                    <path d={d} fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="2" />
                    <motion.path d={d} fill="none" stroke="url(#ah-route)" strokeWidth="2.2" strokeDasharray="5 7" strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 1.4, delay: 0.9 + i * 0.18, ease }} />
                    {!reduced && (
                      <circle r="4" fill="#38bdf8">
                        <animateMotion dur={`${3.2 + i * 0.5}s`} begin={`${1.6 + i * 0.3}s`} repeatCount="indefinite" path={d} />
                      </circle>
                    )}
                    <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.6 + i * 0.18, duration: 0.5 }} style={{ transformOrigin: `${r.x}px ${r.y}px` }}>
                      <circle cx={r.x} cy={r.y} r="10" fill="rgba(56,189,248,.18)" />
                      <circle cx={r.x} cy={r.y} r="4.5" fill="#fff" />
                      <text x={r.x} y={r.y - 16} textAnchor="middle" className="fill-white font-semibold" fontSize="16">{r.name}</text>
                    </motion.g>
                  </g>
                )
              })}
              {/* Mumbai hub */}
              <circle cx={HUB.x} cy={HUB.y} r="26" fill="rgba(56,189,248,.15)">
                {!reduced && <animate attributeName="r" values="16;34;16" dur="3s" repeatCount="indefinite" />}
                {!reduced && <animate attributeName="opacity" values="1;0.2;1" dur="3s" repeatCount="indefinite" />}
              </circle>
              <circle cx={HUB.x} cy={HUB.y} r="9" fill="#38bdf8" stroke="#fff" strokeWidth="3" />
              <rect x={HUB.x - 44} y={HUB.y + 18} width="88" height="26" rx="13" fill="#fff" />
              <text x={HUB.x} y={HUB.y + 36} textAnchor="middle" fontSize="13" fontWeight="700" fill="#3c4183">Mumbai HQ</text>
            </svg>

            {/* stats strip */}
            <div className="relative mt-3 grid grid-cols-3 divide-x divide-white/15 rounded-2xl bg-white/10 py-4 ring-1 ring-white/15 backdrop-blur-md">
              {HERO_STATS.map(([v, l], i) => (
                <motion.div key={l} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 + i * 0.12, duration: 0.5 }} className="text-center">
                  <div className="font-display text-[clamp(1.4rem,2vw,1.9rem)] font-bold leading-none">{v}</div>
                  <div className="mt-1.5 text-[11px] font-medium uppercase tracking-wider text-white/70 sm:text-xs">{l}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* floating chips */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.4, duration: 0.6, ease }}
            className="absolute -left-2 top-[58%] hidden items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_20px_40px_-15px_rgba(8,26,61,.45)] ring-1 ring-navy/10 sm:-left-8 sm:flex">
            <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-navy to-[#2f4fa3] text-white"><Ship size={18} /></span>
            <span className="leading-tight"><span className="block text-[11px] font-semibold uppercase tracking-wider text-slate">Services</span><span className="block font-display text-sm font-bold text-navy">Ocean · Air · Reefer</span></span>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6, duration: 0.6, ease }}
            className="absolute -bottom-5 right-6 hidden items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_20px_40px_-15px_rgba(8,26,61,.45)] ring-1 ring-navy/10 sm:flex">
            <span className="grid size-10 place-items-center rounded-xl bg-sky/15 text-sky-600"><Globe2 size={18} /></span>
            <span className="leading-tight"><span className="block text-[11px] font-semibold uppercase tracking-wider text-slate">Worldwide</span><span className="block font-display text-sm font-bold text-navy">Import &amp; Export</span></span>
          </motion.div>
        </motion.div>
  )
}

/* "Cargo ticket" hero visual: a premium shipping-label / boarding-pass card with a moving
   ship on the route, perforated stub, barcode and an "approved" stamp that drops in. */
function CargoTicket() {
  const reduced = useReducedMotion()
  const rows = [['Shipper', 'Shipal Line India'], ['Mode', 'Ocean · Air'], ['Since', '2021'], ['Offices', '4 in India']]
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotate: -4 }}
      animate={{ opacity: 1, y: 0, rotate: -2 }}
      transition={{ duration: 1.1, delay: 0.4, ease }}
      className="relative mx-3 sm:mx-8 lg:mx-0"
    >
      {/* second ticket peeking behind */}
      <div aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 rotate-[5deg] rounded-[1.75rem] bg-gradient-to-br from-sky/40 to-navy/30" />

      <motion.div animate={reduced ? {} : { y: [0, -8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="relative overflow-hidden rounded-[1.75rem] bg-white shadow-[0_40px_90px_-40px_rgba(8,26,61,.7)] ring-1 ring-navy/10">
        {/* header */}
        <div className="relative flex items-center justify-between bg-gradient-to-r from-[#0a1f4d] via-navy to-[#2f4fa3] px-6 py-4 text-white">
          <div aria-hidden className="absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(255,255,255,.3)_1px,transparent_1px)] [background-size:14px_14px]" />
          <span className="relative whitespace-nowrap font-display text-base font-bold tracking-wide sm:text-lg">SHIPAL<span className="text-sky">.</span> CARGO PASS</span>
          <span className="relative rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ring-1 ring-white/25">Priority</span>
        </div>

        {/* route */}
        <div className="px-6 pt-6">
          <div className="flex items-end justify-between">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate">From</div>
              <div className="font-display text-[clamp(2.2rem,3.6vw,3.2rem)] font-bold leading-none text-navy">BOM</div>
              <div className="mt-1 text-sm font-medium text-slate">Mumbai, India</div>
            </div>
            <div className="text-right">
              <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate">To</div>
              <div className="font-display text-[clamp(2.2rem,3.6vw,3.2rem)] font-bold leading-none text-sky-600">WORLD</div>
              <div className="mt-1 text-sm font-medium text-slate">5+ global markets</div>
            </div>
          </div>
          <div className="relative my-5 h-8">
            <div className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-navy/20" />
            <span className="absolute left-0 top-1/2 size-3 -translate-y-1/2 rounded-full bg-navy" />
            <span className="absolute right-0 top-1/2 size-3 -translate-y-1/2 rounded-full bg-sky" />
            <motion.span
              className="absolute top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full bg-gradient-to-br from-navy to-[#2f4fa3] text-white shadow-lg"
              initial={{ left: '0%' }} animate={reduced ? { left: '45%' } : { left: ['2%', '88%', '2%'] }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            >
              <Ship size={15} />
            </motion.span>
          </div>
          <div className="flex flex-wrap gap-2">
            {['USA', 'Europe', 'Thailand', 'Vietnam', 'Malaysia'].map((c, i) => (
              <motion.span key={c} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 + i * 0.1 }}
                className="rounded-full bg-sky/10 px-3 py-1 text-xs font-semibold text-navy ring-1 ring-sky/25">{c}</motion.span>
            ))}
          </div>
        </div>

        {/* perforation */}
        <div className="relative my-6">
          <span className="absolute -left-4 top-1/2 size-8 -translate-y-1/2 rounded-full bg-[#f3f6fb] ring-1 ring-navy/10" />
          <span className="absolute -right-4 top-1/2 size-8 -translate-y-1/2 rounded-full bg-[#f3f6fb] ring-1 ring-navy/10" />
          <div className="mx-6 border-t-2 border-dashed border-navy/15" />
        </div>

        {/* details + barcode */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-4 px-6">
          {rows.map(([k, v]) => (
            <div key={k}>
              <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate">{k}</div>
              <div className="mt-0.5 font-semibold text-navy">{v}</div>
            </div>
          ))}
        </div>
        <div className="mt-6 px-6 pb-6 pr-36">
          <div aria-hidden className="flex h-12 items-end gap-[3px]">
            {Array.from({ length: 30 }, (_, i) => (
              <span key={i} className="block h-full bg-navy" style={{ width: [1, 2, 3, 1, 2][(i * 7) % 5], opacity: i % 6 === 0 ? 0.35 : 0.9 }} />
            ))}
          </div>
          <span className="mt-2 block font-mono text-xs tracking-widest text-slate">SHP-2021-IN</span>
        </div>

        {/* stamp */}
        <motion.div
          initial={{ opacity: 0, scale: 2.2, rotate: -30 }}
          animate={{ opacity: 1, scale: 1, rotate: -14 }}
          transition={{ delay: 1.8, duration: 0.45, type: 'spring', stiffness: 260, damping: 16 }}
          className="pointer-events-none absolute bottom-5 right-6 grid size-24 place-items-center rounded-full border-[3px] border-double border-sky-600/80 text-center text-sky-600/90"
        >
          <span className="text-[10px] font-bold uppercase leading-tight tracking-[0.14em]">Trusted<br /><span className="text-base">Partner</span><br />Since 2021</span>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

/* "Photo collage" hero visual: arch port photo, tilted air photo, floating Shipal ship,
   rotating "since 2021" seal and a stats chip. */
function AboutCollage({ reduced }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, -60])
  const y2 = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, 50])
  const seal = 'SHIPAL LINE INDIA • SINCE 2021 • '
  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[540px] pb-14 pt-4 sm:pb-16 lg:mx-0 lg:ml-auto">
      <motion.div
        initial={{ clipPath: 'inset(100% 0 0 0)' }}
        animate={{ clipPath: 'inset(0% 0 0 0)' }}
        transition={{ duration: 1.3, delay: 0.3, ease }}
        style={{ y: y1 }}
        className="relative ml-auto w-[78%] overflow-hidden rounded-b-[2rem] rounded-t-full shadow-[0_40px_80px_-35px_rgba(8,26,61,.6)] ring-[6px] ring-white"
      >
        <Img image={IMG.portSunrise} priority sizes="(min-width:1024px) 440px, 80vw" className="aspect-[6/7]" imgClassName="h-full w-full scale-105 object-cover" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061a3d]/75 via-[#061a3d]/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5 pb-16 text-right text-white sm:p-6 sm:pb-20">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sky">Our promise</span>
          <p className="mt-1 font-display text-lg font-bold leading-snug sm:text-xl">Efficiency &amp; reliability<br />in every shipment</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -40, rotate: -8 }}
        animate={{ opacity: 1, x: 0, rotate: -4 }}
        transition={{ duration: 1, delay: 0.8, ease }}
        style={{ y: y2 }}
        className="absolute left-0 top-[14%] w-[40%] overflow-hidden rounded-3xl shadow-[0_30px_60px_-25px_rgba(8,26,61,.6)] ring-[5px] ring-white"
      >
        <div className="aspect-[3/4]"><img src={`${BASE}images/deck-air.png`} alt="Cargo plane flying over a port at sunset" className="h-full w-full object-cover" loading="eager" /></div>
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-navy backdrop-blur">✈ Air freight</span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 1.1, ease }}
        className="absolute -right-1 -top-2 grid size-[112px] place-items-center rounded-full bg-white shadow-[0_20px_40px_-15px_rgba(8,26,61,.5)] ring-1 ring-navy/10 sm:size-[128px]"
      >
        <svg viewBox="0 0 100 100" className={`absolute inset-0 size-full ${reduced ? '' : 'animate-[spin_18s_linear_infinite]'}`} aria-hidden>
          <defs><path id="seal-c" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
          <text fontSize="9.2" fontWeight="700" letterSpacing="2.4" fill="#3c4183"><textPath href="#seal-c" textLength="236" lengthAdjust="spacing">{seal}</textPath></text>
        </svg>
        <span className="grid size-12 place-items-center rounded-full bg-gradient-to-br from-navy to-[#2f4fa3] text-white shadow-lg sm:size-14"><Anchor size={22} /></span>
      </motion.div>

      <motion.img
        src={`${BASE}images/shipal-ship-3d.png`}
        alt="Shipal container ship"
        initial={{ opacity: 0, x: -80 }}
        animate={reduced ? { opacity: 1, x: 0 } : { opacity: 1, x: 0, y: [0, -8, 0] }}
        transition={reduced ? { duration: 1, delay: 1 } : { opacity: { duration: 1, delay: 1 }, x: { duration: 1.2, delay: 1, ease }, y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 2.2 } }}
        className="pointer-events-none absolute -left-4 bottom-6 w-[55%] drop-shadow-[0_25px_25px_rgba(8,26,61,.35)] sm:-left-10"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.6, ease }}
        className="absolute bottom-0 right-2 flex divide-x divide-navy/10 rounded-2xl bg-white py-3 shadow-[0_20px_40px_-15px_rgba(8,26,61,.45)] ring-1 ring-navy/10"
      >
        {HERO_STATS.map(([v, l]) => (
          <div key={l} className="px-3.5 text-center sm:px-5">
            <div className="font-display text-xl font-bold leading-none text-navy sm:text-2xl">{v}</div>
            <div className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-slate sm:text-[11px]">{l}</div>
          </div>
        ))}
      </motion.div>
    </div>
  )
}

function AboutHero() {
  const reduced = useReducedMotion()
  const [first, second] = [ABOUT.heading.split(' with ')[0], `with ${ABOUT.heading.split(' with ')[1]}`]
  return (
    <section className="relative isolate overflow-hidden pb-2 pt-28 sm:pt-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black_60%,transparent)]">
        <div className="absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-sky/15 blur-[120px]" />
        <div className="absolute -left-40 top-40 h-[420px] w-[420px] rounded-full bg-navy/10 blur-[120px]" />
        <div className="dotgrid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
      </div>

      <div className="container-x grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        {/* LEFT */}
        <div className="lg:self-start lg:pt-6">
          <Reveal>
            <span className="inline-flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-sm font-semibold text-navy shadow-[0_10px_30px_-15px_rgba(8,26,61,.45)] ring-1 ring-navy/10">
              <span className="rounded-full bg-gradient-to-r from-navy to-[#2f4fa3] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-white">About us</span>
              <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-sky opacity-75" /><span className="relative inline-flex size-2 rounded-full bg-sky" /></span>
              Shipal Line India · Since 2021
            </span>
          </Reveal>
          <MaskHeading as="h1" immediate delay={0.3} className="mt-7 font-display text-[clamp(2.2rem,3.45vw,3.8rem)] font-extrabold leading-[1.04] tracking-[-0.02em] text-navy" lines={[first, (
            <span key="m">
              with Precision{' '}
              <span className="relative inline-block bg-gradient-to-r from-[#2f4fa3] via-sky-600 to-sky bg-clip-text text-transparent">
                Logistics
              </span>
            </span>
          )]} />
          <Reveal delay={0.5}>
            <p className="mt-8 max-w-xl border-l-[3px] border-sky pl-5 text-[clamp(17px,1.35vw,20px)] leading-relaxed text-navy/75">{ABOUT.intro}</p>
          </Reveal>
          <Reveal delay={0.6} className="mt-8 flex flex-wrap gap-3 max-sm:[&_a]:px-5">
            <Button to="/contact">Talk to our team</Button>
            <Button to="/services" variant="ghost">Our services</Button>
          </Reveal>
          <Reveal delay={0.7} className="mt-8 flex flex-wrap gap-2.5">
            {[[MapPin, 'Headquartered in Mumbai'], [Ship, 'Sea · Air · Reefer'], [Globe2, 'Import & Export']].map(([I, t]) => (
              <span key={t} className="inline-flex items-center gap-2 rounded-2xl bg-white/80 px-3 py-2 text-[13px] font-semibold text-navy ring-1 ring-navy/10 backdrop-blur transition hover:-translate-y-0.5 hover:ring-sky/50">
                <span className="grid size-7 place-items-center rounded-lg bg-sky/15 text-sky-600"><I size={15} /></span>{t}
              </span>
            ))}
          </Reveal>
        </div>

        {HERO_STYLE === 'collage' ? <AboutCollage reduced={reduced} /> : HERO_STYLE === 'ticket' ? <CargoTicket /> : <NetworkCard reduced={reduced} />}
      </div>
    </section>
  )
}

export default function About() {
  return (
    <>
      <Seo
        title="About Shipal | Freight Forwarding & Logistics Company in Mumbai"
        description="Shipal Line India Pvt Ltd is a leading freight forwarding company headquartered in Mumbai, India, founded in 2021 by Director Parag Gurav. Air freight and sea freight across Malaysia, Vietnam, the USA, Europe and Thailand."
        path="/about"
        jsonLd={breadcrumbLd([{ label: 'Home', to: '/' }, { label: 'About', to: '/about' }])}
      />
      <AboutHero />
      <DirectorSection />
      <TeamSection />

      {/* Highlights */}
      <section className="container-x pt-14 sm:pt-20">
        <div className="grid gap-4 sm:grid-cols-3">
          {ABOUT.highlights.map((h, i) => {
            const I = HL_ICONS[i] || Globe2
            return (
              <motion.div
                key={h}
                initial={{ opacity: 0, y: 40, rotateX: 25 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.9, ease, delay: i * 0.12 }}
                style={{ transformPerspective: 900 }}
                className="group relative overflow-hidden rounded-2xl border border-navy/10 bg-white p-6 shadow-[0_20px_50px_-35px_rgba(8,26,61,.5)] transition duration-500 hover:-translate-y-1.5 hover:border-sky/40 hover:shadow-[0_30px_60px_-30px_rgba(8,120,200,.45)]"
              >
                <div className="relative flex items-center gap-4">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-navy to-sky-600 text-white shadow-[0_12px_24px_-10px_rgba(8,120,200,.7)] transition duration-500 group-hover:rotate-6 group-hover:scale-110"><I size={24} /></span>
                  <span className="font-display text-xl font-semibold leading-snug text-navy">{h}</span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* Story */}
      <section className="container-x py-20 sm:py-28">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#061a3d] via-navy-900 to-[#0b3a78] p-5 text-white shadow-[0_50px_100px_-50px_rgba(8,26,61,.8)] sm:p-10 lg:p-14">
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:22px_22px]" />

          <div className="relative grid gap-10 lg:grid-cols-12 lg:gap-14">
            {/* left: heading + photo */}
            <div className="lg:col-span-5">
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-sky ring-1 ring-white/15">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky shadow-[0_0_10px_2px_rgba(8,168,228,.8)]" /> Our story
                </span>
              </Reveal>
              <MaskHeading
                className="mt-6 text-[clamp(2rem,3.6vw,3.4rem)] font-semibold leading-[1.02] text-white"
                lines={['Moving businesses', 'beyond borders.']}
              />
              <Reveal delay={0.1}>
                <p className="mt-6 border-l-2 border-sky pl-5 text-lg leading-relaxed text-white/85 sm:text-xl">{STORY.lead}</p>
              </Reveal>
              <Reveal delay={0.15} className="group relative mt-8 overflow-hidden rounded-2xl ring-1 ring-white/15">
                <Img image={IMG.customsClose} sizes="(min-width:1024px) 34vw, 100vw" className="aspect-[16/11]" imgClassName="transition-transform duration-[1.6s] ease-out group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061a3d]/80 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap gap-2 p-4 sm:p-5">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-medium text-white ring-1 ring-white/20 backdrop-blur-md sm:text-sm">
                    <MapPin size={14} className="text-sky" /> Headquartered in Mumbai, India
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-sky px-3.5 py-1.5 text-xs font-semibold text-white sm:text-sm">
                    <CalendarDays size={14} /> Since 2021
                  </span>
                </div>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-6 rounded-2xl bg-gradient-to-r from-sky/20 to-transparent p-5 font-display text-lg font-medium leading-relaxed text-white ring-1 ring-sky/25 sm:p-6">
                  {STORY.close}
                </p>
              </Reveal>
            </div>

            {/* right: story timeline */}
            <div className="lg:col-span-7">
              <ol className="relative">
                <span aria-hidden className="absolute bottom-8 left-[19px] top-8 w-px bg-gradient-to-b from-sky via-white/20 to-transparent sm:left-[23px]" />
                {STORY.steps.map((step, i) => (
                  <Reveal as="li" key={step.title} delay={0.1 + i * 0.08} className="relative flex gap-3 pb-5 last:pb-0 sm:gap-6">
                    <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-sky to-[#2f72c0] font-display text-base font-semibold text-white shadow-[0_0_0_6px_rgba(8,168,228,.15)] sm:h-12 sm:w-12 sm:text-lg">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="flex-1 rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-white/[0.1] sm:p-6">
                      <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">{step.title}</h3>
                      <p className="mt-2 leading-relaxed text-white/75 sm:text-[18px]">{step.text}</p>
                      {step.markets && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {step.markets.map((m) => (
                            <span key={m} className="rounded-full bg-sky/15 px-3 py-1 text-sm font-medium text-[#7fe0ff] ring-1 ring-sky/30">{m}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Who we are + film */}
      <section className="container-x grid gap-5 md:grid-cols-12">
        <Reveal className="group relative overflow-hidden rounded-3xl md:col-span-7">
          <Video k="cranes" className="aspect-[4/3] h-full" />
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061a3d]/50 to-transparent" />
          <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-sm font-medium text-white ring-1 ring-white/25 backdrop-blur-md">
            <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" /> At the port
          </span>
        </Reveal>
        <Reveal delay={0.1} className="relative flex flex-col justify-between gap-6 overflow-hidden rounded-3xl bg-gradient-to-br from-[#061a3d] via-navy to-[#0b3a78] p-8 text-white sm:p-10 md:col-span-5">
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-sky ring-1 ring-white/15"><Building2 size={14} /> Who we are</span>
            <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-white/85">{ABOUT.whoWeAre.map((p) => <p key={p}>{p}</p>)}</div>
          </div>
          <Link to="/services" className="group relative inline-flex w-fit items-center gap-2 rounded-full bg-sky px-5 py-2.5 font-semibold text-white transition hover:bg-white hover:text-navy">
            Explore services <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </section>

      {/* Promise: Worldwide Service — photo + navy content side by side */}
      <section className="container-x pt-5">
        {ABOUT.promise.slice(0, 1).map((p) => (
          <Reveal key={p.title}>
            <div className="group grid overflow-hidden rounded-3xl bg-gradient-to-br from-[#061a3d] via-navy to-[#0b3a78] shadow-[0_40px_80px_-40px_rgba(8,26,61,.6)] md:grid-cols-12">
              <div className="relative aspect-[16/9] overflow-hidden md:col-span-7 md:aspect-auto md:min-h-[340px]">
                <Img image={WORLDWIDE_IMG} className="absolute inset-0" imgClassName="transition-transform duration-[1.6s] ease-out group-hover:scale-110" sizes="(min-width:768px) 60vw, 100vw" />
                <div aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 animate-[topbar-shine_9s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/15 to-transparent" />
              </div>
              <div className="relative flex flex-col justify-center p-8 sm:p-12 md:col-span-5">
                <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-sky text-white shadow-[0_14px_30px_-10px_rgba(8,168,228,.8)] transition duration-500 group-hover:rotate-6"><Globe2 size={24} /></span>
                <h3 className="relative mt-6 text-3xl font-semibold text-white sm:text-4xl">{p.title}</h3>
                <p className="relative mt-3 max-w-md text-[17px] leading-relaxed text-white/85">{p.text}</p>
                <span aria-hidden className="relative mt-6 block h-[3px] w-12 origin-left rounded-full bg-sky transition-all duration-500 group-hover:w-28" />
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      {/* Values */}
      <section className="relative py-24 sm:py-32">
        <div className="container-x">
          <div className="grid items-end gap-6 md:grid-cols-12">
            <div className="md:col-span-8">
              <Reveal><span className="eyebrow">What we stand for</span></Reveal>
              <MaskHeading className="display-lg mt-5 max-w-4xl" lines={['What every shipment', 'can count on.']} />
            </div>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {VALUES.map((v, i) => {
              const Icon = V_ICONS[v.icon] || ShieldCheck
              return (
                <motion.div
                  key={v.t}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.9, ease, delay: i * 0.1 }}
                >
                  <TiltCard className="h-full rounded-3xl">
                    <div className="group relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-3xl bg-white p-7 ring-1 ring-navy/10 transition duration-500 hover:ring-transparent">
                      {/* navy fill rises on hover */}
                      <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-gradient-to-t from-[#061a3d] via-navy to-[#1f3f86] transition-transform duration-500 ease-out group-hover:scale-y-100" />
                      <div className="relative">
                        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-sky-50 text-sky-600 transition duration-500 group-hover:bg-white/10 group-hover:text-sky"><Icon size={26} /></span>
                      </div>
                      <div className="relative">
                        <h3 className="font-display text-2xl font-semibold text-navy transition duration-500 group-hover:text-white">{v.t}</h3>
                        <p className="mt-3 text-slate transition duration-500 group-hover:text-white/80">{v.d}</p>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#061a3d] via-navy to-[#0b3a78] p-8 text-white sm:p-14">
            <div className="relative flex flex-col gap-7 sm:flex-row sm:items-center">
              <span className="relative grid h-20 w-20 shrink-0 place-items-center rounded-full bg-sky text-white shadow-[0_0_0_10px_rgba(8,168,228,.15)]">
                <span className="absolute inset-0 animate-ping rounded-full bg-sky/30" />
                <Eye size={32} className="relative" />
              </span>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky">Our vision</p>
                <p className="mt-3 max-w-4xl font-display text-[clamp(1.5rem,2.8vw,2.6rem)] font-semibold leading-tight">{ABOUT.vision}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Presence */}
      <section className="relative mt-24 overflow-hidden bg-mist py-24 sm:py-28">
        <div aria-hidden className="dotgrid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_left,black,transparent_70%)]" />
        <div className="container-x relative grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal><span className="eyebrow">Where we are</span></Reveal>
            <MaskHeading className="display-md mt-5" lines={['Four offices,', 'two countries.']} />
            <Reveal delay={0.1}><p className="lead mt-6">Corporate office in Marol, Andheri East, Mumbai — with branches in Delhi-NCR and Chennai, and an overseas branch in Bangkok.</p></Reveal>
            <Reveal delay={0.2} className="mt-8">
              <Button to="/contact" variant="sky">Contact our offices</Button>
            </Reveal>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {OFFICES.map((o, i) => {
              const hq = i === 0
              return (
                <motion.div
                  key={o.key}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.8, ease, delay: i * 0.1 }}
                  className={`group relative overflow-hidden rounded-3xl p-6 transition duration-500 hover:-translate-y-1.5 ${hq ? 'bg-gradient-to-br from-navy to-[#0b3a78] text-white shadow-[0_30px_60px_-30px_rgba(8,26,61,.7)]' : 'bg-white ring-1 ring-navy/10 hover:shadow-[0_30px_60px_-35px_rgba(8,26,61,.45)]'}`}
                >
                  <div className="relative flex items-start justify-between gap-3">
                    <span className={`grid h-11 w-11 place-items-center rounded-2xl ${hq ? 'bg-white/10 text-sky' : 'bg-sky-50 text-sky-600'}`}><MapPin size={20} /></span>
                    {hq && <span className="inline-flex items-center gap-1 rounded-full bg-sky px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white"><Star size={12} /> HQ</span>}
                  </div>
                  <p className={`relative mt-5 text-sm font-semibold ${hq ? 'text-sky' : 'text-sky-600'}`}>{o.label}</p>
                  <p className={`relative mt-1 font-display text-2xl font-semibold ${hq ? 'text-white' : 'text-navy'}`}>{o.city}</p>
                  <p className={`relative mt-3 text-sm leading-relaxed ${hq ? 'text-white/80' : 'text-slate'}`}>{o.address}</p>
                  {o.map && <a href={o.map} target="_blank" rel="noopener noreferrer" className={`relative mt-4 inline-flex items-center gap-1 text-sm font-semibold ${hq ? 'text-sky hover:text-white' : 'text-sky-600'}`}>Open in Google Maps <ArrowUpRight size={14} /></a>}
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <CtaBand image={IMG.shipNight} title="Ready to ship with Shipal?" muted="Get a quote in minutes." />
    </>
  )
}