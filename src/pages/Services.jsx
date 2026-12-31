import { useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, ArrowDown, Clock, Check, Ship, Plane, Warehouse, Globe2, FileCheck2, Truck, ShieldCheck } from 'lucide-react'
import { Seo, Reveal, MaskHeading, Img, CtaBand, Button } from '../components/ui.jsx'
import { SERVICES, REEFER, IMG } from '../data/site.js'
import { GuideSection } from '../sections/GuideFaq.jsx'
import { useIsMobile } from '../hooks/useMedia.js'
import ServicePhoto from '../components/ServicePhoto.jsx'

const HERO_IMG = { k: 'portAerial', px: 13025947, alt: 'Shipping port with stacked containers and cranes under a blue sky' }
const ease = [0.22, 1, 0.36, 1]

const MODE_ICON = { 'ocean-freight': Ship, 'air-freight': Plane, warehousing: Warehouse }

const HERO_MODES = [
  [Ship, 'Ocean freight', 'LCL & FCL'],
  [Plane, 'Air freight', 'When time matters'],
  [Warehouse, 'Warehousing', 'Coming soon'],
]

/* Full-screen hero: photo background with slow zoom + parallax, animated text and glass cards. */
function ServicesHeroPhoto() {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])

  const rise = (delay) => ({
    initial: reduced ? false : { opacity: 0, y: 36 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease, delay },
  })

  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-[#061a3d] pb-8 pt-36 text-white sm:pb-12 lg:pt-52">
      {/* background photo */}
      <motion.div style={reduced ? {} : { y }} className="absolute inset-0 -z-20">
        <motion.div
          initial={reduced ? false : { scale: 1.18 }}
          animate={{ scale: 1 }}
          transition={{ duration: 8, ease: 'easeOut' }}
          className="relative h-full w-full"
        >
          <Img image={HERO_IMG} className="absolute inset-0" imgClassName="h-full w-full object-cover" sizes="100vw" />
        </motion.div>
      </motion.div>
      {/* overlays keep the text readable */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#061a3d] via-[#061a3d]/60 to-[#061a3d]/20" />
      <div aria-hidden className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-[#061a3d]/80 to-transparent md:block" />

      <div className="container-x w-full">
        <motion.span {...rise(0.1)} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-sky ring-1 ring-white/20 backdrop-blur-md">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sky" /> Services
        </motion.span>

        <h1 className="mt-5 font-display whitespace-nowrap text-[clamp(1.5rem,6.8vw,6rem)] font-bold leading-[1.1] tracking-[-0.02em] !text-white">
          <motion.span {...rise(0.25)} className="inline-block">Every mode.</motion.span>{' '}
          <motion.span {...rise(0.4)} className="inline-block text-sky">One partner.</motion.span>
        </h1>

        <motion.p {...rise(0.55)} className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
          Shipal Line India coordinates and ships goods from one place to another on behalf of shippers. Choose a single service or combine them into one end-to-end movement.
        </motion.p>

        <motion.div {...rise(0.7)} className="mt-7 flex flex-wrap items-center gap-3">
          <Button to="/quote" variant="sky">Get a quote</Button>
          <button
            type="button"
            onClick={() => document.getElementById('our-services')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })}
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-white ring-1 ring-white/40 backdrop-blur-md transition hover:bg-white hover:text-navy"
          >
            Explore services <ArrowDown size={18} className="animate-bounce" />
          </button>
        </motion.div>

        <div className="mt-10 grid gap-3 sm:grid-cols-3 lg:mt-14">
          {HERO_MODES.map(([I, title, sub], i) => (
            <motion.div
              key={title}
              {...rise(0.85 + i * 0.12)}
              className="group flex items-center gap-4 rounded-2xl bg-white/10 p-4 ring-1 ring-white/20 backdrop-blur-md transition-colors duration-300 hover:bg-white/20 sm:p-5"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-sky text-white transition duration-300 group-hover:rotate-6 group-hover:scale-110"><I size={22} /></span>
              <span>
                <span className="block font-display text-lg font-semibold leading-tight">{title}</span>
                <span className="block text-sm text-white/70">{sub}</span>
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Which hero the Services page shows: 'deck' (light split hero with a rotating card deck) or 'photo' (full-screen photo).
const SERVICES_HERO_STYLE = 'deck'

// Local HD photos for the deck, cropped to the tall card frame (public/images).
// Deck photos: PNG files in public/images (deck-ocean.png, deck-air.png, deck-warehouse.png).
const DECK_BASE = import.meta.env.BASE_URL
const DECK_IMG = {
  ocean: { src: `${DECK_BASE}images/deck-ocean.png`, alt: 'Aerial view of a loaded container ship sailing across the open sea' },
  air: { src: `${DECK_BASE}images/deck-air.png`, alt: 'Cargo plane flying over a port at sunset' },
  warehouse: { src: `${DECK_BASE}images/deck-warehouse.png`, alt: 'Warehouse aisle with racks of packed cartons' },
}
const DECK = [
  { Icon: Ship, title: 'Ocean Freight', sub: 'LCL & FCL', img: DECK_IMG.ocean, to: '/services/ocean-freight' },
  { Icon: Plane, title: 'Air Freight', sub: 'When time matters', img: DECK_IMG.air, to: '/services/air-freight' },
  { Icon: Warehouse, title: 'Warehousing', sub: 'Coming soon', img: DECK_IMG.warehouse, to: '/services/warehousing', soon: true },
]

/* Light split hero: text on the left; on the right a fanned deck of service cards that
   rotates every few seconds (hover or tap a card to bring it to the front). */
function ServicesHeroDeck() {
  const reduced = useReducedMotion()
  const [front, setFront] = useState(0)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (reduced || paused) return
    const id = setInterval(() => setFront((f) => (f + 1) % DECK.length), 3200)
    return () => clearInterval(id)
  }, [reduced, paused])
  const rise = (delay) => ({ initial: reduced ? false : { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, ease, delay } })

  return (
    <section className="relative isolate overflow-hidden pb-10 pt-28 sm:pt-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black_60%,transparent)]">
        <div className="absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-sky/15 blur-[120px]" />
        <div className="absolute -left-40 top-40 h-[420px] w-[420px] rounded-full bg-navy/10 blur-[120px]" />
        <div className="dotgrid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
      </div>

      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        {/* LEFT */}
        <div>
          <motion.span {...rise(0.1)} className="inline-flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-sm font-semibold text-navy shadow-[0_10px_30px_-15px_rgba(8,26,61,.45)] ring-1 ring-navy/10">
            <span className="rounded-full bg-gradient-to-r from-navy to-[#2f4fa3] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-white">Services</span>
            <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-sky opacity-75" /><span className="relative inline-flex size-2 rounded-full bg-sky" /></span>
            Sea · Air · Reefer
          </motion.span>
          <h1 className="mt-7 font-display text-[clamp(2.4rem,4.6vw,4.8rem)] font-extrabold leading-[1.02] tracking-[-0.02em] text-navy">
            <motion.span {...rise(0.25)} className="block">Every mode.</motion.span>
            <motion.span {...rise(0.4)} className="block bg-gradient-to-r from-[#2f4fa3] via-sky-600 to-sky bg-clip-text text-transparent">One partner.</motion.span>
          </h1>
          <motion.p {...rise(0.55)} className="mt-8 max-w-xl border-l-[3px] border-sky pl-5 text-[clamp(17px,1.35vw,20px)] leading-relaxed text-navy/75">
            Shipal Line India coordinates and ships goods from one place to another on behalf of shippers. Choose a single service or combine them into one end-to-end movement.
          </motion.p>
          <motion.div {...rise(0.7)} className="mt-8 flex flex-wrap items-center gap-3">
            <Button to="/quote">Get a quote</Button>
            <button type="button" onClick={() => document.getElementById('our-services')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-navy ring-1 ring-navy/15 transition hover:ring-navy/40">
              Explore services <ArrowDown size={18} className="animate-bounce" />
            </button>
          </motion.div>
          {/* mode switch: also controls the deck */}
          <motion.div {...rise(0.85)} className="mt-9 inline-flex rounded-2xl bg-white p-1.5 shadow-[0_10px_30px_-18px_rgba(8,26,61,.45)] ring-1 ring-navy/10">
            {DECK.map((d, i) => (
              <button key={d.title} type="button" onClick={() => { setFront(i); setPaused(true) }} aria-pressed={front === i}
                className={`relative inline-flex items-center gap-2 rounded-xl px-3 py-2 text-[13px] font-semibold transition sm:px-4 sm:text-sm ${front === i ? 'text-white' : 'text-navy hover:bg-navy/5'}`}>
                {front === i && <motion.span layoutId="mode-pill" className="absolute inset-0 rounded-xl bg-gradient-to-r from-navy to-[#2f4fa3]" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                <d.Icon size={16} className="relative" /><span className="relative">{d.title.split(' ')[0]}</span>
              </button>
            ))}
          </motion.div>
        </div>

        {/* RIGHT: fanned card deck */}
        <div className="relative mx-auto h-[420px] w-full max-w-[520px] sm:h-[500px] lg:mr-0" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          {DECK.map((d, i) => {
            const pos = (i - front + DECK.length) % DECK.length // 0 = front, 1 = right, 2 = left
            const layout = [
              { x: '0%', rotate: 0, scale: 1, z: 30, opacity: 1 },
              { x: '26%', rotate: 8, scale: 0.86, z: 20, opacity: 0.95 },
              { x: '-26%', rotate: -8, scale: 0.86, z: 10, opacity: 0.95 },
            ][pos]
            return (
              <motion.div key={d.title}
                initial={reduced ? false : { opacity: 0, y: 60 }}
                animate={{ opacity: layout.opacity, y: 0, x: layout.x, rotate: layout.rotate, scale: layout.scale }}
                transition={{ type: 'spring', stiffness: 120, damping: 20, delay: reduced ? 0 : 0.2 + i * 0.08 }}
                style={{ zIndex: layout.z }}
                onClick={() => { setFront(i); setPaused(true) }}
                className="absolute inset-x-[16%] inset-y-0 cursor-pointer overflow-hidden rounded-[2rem] bg-navy shadow-[0_40px_80px_-35px_rgba(8,26,61,.7)] ring-[5px] ring-white"
              >
                <img src={d.img.src} alt={d.img.alt} loading="eager" decoding="async" className={`absolute inset-0 h-full w-full object-cover object-center transition duration-[1.2s] ${pos === 0 ? 'scale-110 brightness-105 saturate-[1.15]' : 'scale-100 brightness-[.7] saturate-[.9]'}`} />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061a3d] via-[#061a3d]/30 to-transparent" />
                <span className="absolute left-4 top-4 grid size-11 place-items-center rounded-xl bg-white/90 text-navy shadow-lg backdrop-blur"><d.Icon size={20} /></span>
                <span className="absolute right-4 top-4 rounded-full bg-white/15 px-3 py-1 font-display text-xs font-bold text-white ring-1 ring-white/25 backdrop-blur">0{i + 1}</span>
                <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
                  <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${d.soon ? 'bg-amber-400/20 text-amber-200 ring-1 ring-amber-300/40' : 'bg-sky/20 text-sky ring-1 ring-sky/40'}`}>{d.sub}</span>
                  <p className="mt-2 font-display text-2xl font-bold sm:text-[1.7rem]">{d.title}</p>
                  {pos === 0 && (
                    <Link to={d.to} onClick={(e) => e.stopPropagation()} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-white/90 hover:text-sky">
                      {d.soon ? 'Learn more' : 'View service'} <ArrowUpRight size={16} />
                    </Link>
                  )}
                </div>
              </motion.div>
            )
          })}
          {/* progress dots */}
          <div className="absolute -bottom-7 left-1/2 flex -translate-x-1/2 gap-2">
            {DECK.map((d, i) => (
              <button key={d.title} type="button" aria-label={`Show ${d.title}`} onClick={() => { setFront(i); setPaused(true) }}
                className={`h-2 rounded-full transition-all duration-500 ${front === i ? 'w-8 bg-navy' : 'w-2 bg-navy/25'}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ServicesHero() {
  return SERVICES_HERO_STYLE === 'deck' ? <ServicesHeroDeck /> : <ServicesHeroPhoto />
}

/* One service as a large card. Cards stack on scroll: each one pins near the top
   and gently shrinks as the next slides over it. */
function ServiceCard({ s, i, total }) {
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()
  const mobile = useIsMobile()
  const reduced = reducedMotion || mobile // no stacking effect on phones
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, i === total - 1 ? 1 : 0.92])
  const dim = useTransform(scrollYProgress, [0, 1], [0, i === total - 1 ? 0 : 0.35])
  const Icon = MODE_ICON[s.slug] || s.icon
  const soon = s.soon
  const points = s.groups[0]?.items.slice(0, 4).map(([t]) => t.split(' — ')[0]) || []

  const body = (
    <motion.article
      style={reduced ? {} : { scale }}
      className="group relative grid origin-top overflow-hidden rounded-[28px] bg-white shadow-[0_50px_100px_-50px_rgba(8,26,61,.55)] ring-1 ring-navy/10 lg:grid-cols-12"
    >
      {/* photo */}
      <div className={`relative min-h-[260px] overflow-hidden sm:min-h-[340px] lg:col-span-7 lg:min-h-[480px] ${i % 2 ? 'lg:order-2' : ''}`}>
        <ServicePhoto s={s} sizes="(min-width:1024px) 55vw, 100vw" className={soon ? 'saturate-[.85]' : ''} imgClassName="transition-transform duration-[1.6s] ease-out group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061a3d]/70 via-[#061a3d]/10 to-transparent" />
        {/* light sweep */}
        <div aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 animate-[topbar-shine_9s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        <div className="absolute left-5 top-5 flex items-center gap-2 sm:left-7 sm:top-7">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/90 text-navy shadow-lg backdrop-blur"><Icon size={22} /></span>
          {soon && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3.5 py-1.5 text-sm font-bold uppercase tracking-wider text-navy shadow-lg">
              <Clock size={14} /> Coming soon
            </span>
          )}
        </div>
        <p className="absolute bottom-5 left-5 font-display text-[clamp(1.4rem,2.4vw,2rem)] font-bold text-white sm:bottom-7 sm:left-7">{s.tagline || s.title}</p>
      </div>

      {/* content */}
      <div className="relative flex flex-col justify-center overflow-hidden bg-gradient-to-br from-[#061a3d] via-navy to-[#0b3a78] p-8 text-white sm:p-10 lg:col-span-5 lg:p-12">
        <div aria-hidden className="absolute inset-0 opacity-[0.06] [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:20px_20px]" />
        <h2 className="relative font-display text-[clamp(2rem,3.4vw,3rem)] font-bold leading-tight !text-white">{s.title}</h2>
        <span aria-hidden className="relative mt-4 block h-[3px] w-14 rounded-full bg-sky transition-all duration-500 group-hover:w-28" />
        <p className="relative mt-5 text-[17px] leading-relaxed text-white/85">{s.short}</p>
        {soon ? (
          <p className="relative mt-6 rounded-2xl bg-white/10 p-4 text-[15px] leading-relaxed text-white/85 ring-1 ring-white/15">
            We’re setting up our warehousing service. Ask our team to be the first to know when it opens.
          </p>
        ) : s.slug !== 'ocean-freight' && (
          <ul className="relative mt-6 grid gap-2.5">
            {points.map((t) => (
              <li key={t} className="flex items-start gap-2.5 text-[15.5px] text-white/90">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-sky/20 text-sky"><Check size={12} strokeWidth={3} /></span>{t}
              </li>
            ))}
          </ul>
        )}
        <span className={`relative mt-8 inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 font-semibold transition duration-300 ${soon ? 'bg-white/10 text-white ring-1 ring-white/25 group-hover:bg-white group-hover:text-navy' : 'bg-sky text-white group-hover:bg-white group-hover:text-navy'}`}>
          {soon ? 'Enquire now' : 'Explore service'}
          <ArrowUpRight size={18} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>

      {/* dims slightly as the next card covers it */}
      {!reduced && <motion.div aria-hidden style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-[#061a3d]" />}
    </motion.article>
  )

  return (
    <div ref={ref} className="lg:sticky" style={{ top: `calc(110px + ${i * 22}px)` }}>
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 1, ease }}
      >
        <Link to={soon ? '/contact' : `/services/${s.slug}`} className="block" aria-label={soon ? `${s.title} — coming soon, enquire now` : `Explore ${s.title}`}>
          {body}
        </Link>
      </motion.div>
    </div>
  )
}

const WHY = [
  [Globe2, 'Global network', 'Partners across Asia, Europe and the USA.'],
  [FileCheck2, 'Paperwork handled', 'Bills of lading, airway bills and documents.'],
  [Truck, 'Door to door', 'Pickup at origin, delivery to your door.'],
  [ShieldCheck, 'Cargo cared for', 'Careful handling from booking to arrival.'],
]

/* Reefer: one centred box with a frosty background and animated content. */
function ReeferSection() {
  const reduced = useReducedMotion()
  const show = (delay) => ({
    initial: reduced ? false : { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease, delay },
  })

  return (
    <section className="container-x">
      <motion.div
        {...show(0)}
        className="group relative mx-auto max-w-4xl overflow-hidden rounded-[28px] bg-gradient-to-br from-[#061a3d] via-navy to-[#0877b8] px-6 py-10 text-center text-white shadow-[0_40px_80px_-35px_rgba(8,120,200,.7)] ring-1 ring-sky/30 sm:px-12 sm:py-12"
      >
        {/* frost dots and a light sweep */}
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.1] [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:18px_18px]" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 animate-[topbar-shine_9s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        <div className="relative">
          <motion.span {...show(0.1)} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] ring-1 ring-white/25">
            Cold chain
          </motion.span>
          <motion.h2 {...show(0.2)} className="mt-4 font-display text-[clamp(2.4rem,6vw,4.2rem)] font-bold leading-tight !text-white">{REEFER.title}</motion.h2>
          <motion.span aria-hidden initial={{ width: 0 }} whileInView={{ width: 96 }} viewport={{ once: true }} transition={{ duration: 1.1, ease, delay: 0.4 }} className="mx-auto mt-3 block h-[4px] rounded-full bg-gradient-to-r from-sky to-white" />
          <motion.p {...show(0.35)} className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl">{REEFER.short}</motion.p>
          <motion.div {...show(0.5)} className="mt-7 flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-8">
            <p className="flex items-center gap-3 text-left">
              <span className="font-display text-5xl font-bold text-[#7fe0ff]">85+</span>
              <span className="text-sm leading-tight text-white/75">countries with<br />professionals</span>
            </p>
            <Button to="/quote?mode=reefer" variant="sky">Request reefer rates</Button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}

export default function Services() {
  return (
    <>
      <Seo
        title="Logistics Services | Ocean Freight, Air Freight & Warehousing – Shipal"
        description="Explore Shipal's logistics services: ocean freight (LCL/FCL), air freight and reefer solutions from India. Warehousing coming soon."
        path="/services"
      />
      <ServicesHero />

      {/* Intro to the services */}
      <section id="our-services" className="container-x scroll-mt-28 pt-10 sm:pt-14">
        <div className="max-w-3xl">
          <Reveal><span className="eyebrow">What we do</span></Reveal>
          <MaskHeading className="display-lg mt-5" lines={['Our services']} />
          <motion.span aria-hidden initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, ease, delay: 0.3 }} className="mt-6 block h-[4px] w-24 origin-left rounded-full bg-gradient-to-r from-navy to-sky" />
          <Reveal delay={0.1}><p className="lead mt-6">Sea and air freight from India to the world, with warehousing on the way. Scroll to explore each service.</p></Reveal>
        </div>
      </section>

      {/* Stacking service cards */}
      <section className="container-x relative pt-8">
        <div className="space-y-10 sm:space-y-16">
          {SERVICES.map((s, i) => <ServiceCard key={s.slug} s={s} i={i} total={SERVICES.length} />)}
        </div>
      </section>

      {/* Why ship with us */}
      <section className="container-x py-10 sm:py-14">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map(([I, t, d], i) => (
            <motion.div
              key={t}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, ease, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-3xl bg-white p-7 ring-1 ring-navy/10 transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-35px_rgba(8,26,61,.5)]"
            >
              <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-gradient-to-t from-[#061a3d] via-navy to-[#1f3f86] transition-transform duration-500 ease-out group-hover:scale-y-100" />
              <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-sky-50 text-sky-600 transition duration-500 group-hover:bg-white/10 group-hover:text-sky"><I size={24} /></span>
              <h3 className="relative mt-6 font-display text-xl font-semibold text-navy transition duration-500 group-hover:text-white">{t}</h3>
              <p className="relative mt-2 text-slate transition duration-500 group-hover:text-white/80">{d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <ReeferSection />

      <GuideSection />
      <CtaBand image={IMG.craneSunset} />
    </>
  )
}