import { lazy, Suspense, useRef } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Check, Clock, Quote, Ship, Plane, Warehouse, Boxes, Container, Anchor, Home, Factory, BadgePercent, Timer, ArrowLeftRight, Cpu, PackageCheck, MapPin, ClipboardList, ShieldCheck, ArrowRight } from 'lucide-react'
import { Seo, Reveal, MaskHeading, Img, Button, CtaBand, Video } from '../components/ui.jsx'
import { WhatsAppIcon } from '../components/Social.jsx'
import ServicePhoto from '../components/ServicePhoto.jsx'
import { HeroSlide, HeroLine } from '../components/HeroMotion.jsx'
import { SERVICES, COMPANY, IMG } from '../data/site.js'
import { useReducedMotion, useCan3D } from '../hooks/useMedia.js'
import NotFound from './NotFound.jsx'

const ServiceStage = lazy(() => import('../three/ServiceStage.jsx'))
const MODE_ICON = { 'ocean-freight': Ship, 'air-freight': Plane, warehousing: Warehouse }
// HD photo for the "Planning a … shipment?" band at the bottom of each service page.
const CTA_IMG = {
  'ocean-freight': { ...IMG.craneSunset, alt: 'Cargo ship sailing out of a port at golden sunset' }, // local, 1920px
  warehousing: IMG.warehouseStack, // local, organised warehouse racks
}
// Sections that are not shown on the service page.
const HIDDEN_GROUPS = ['Shipping Options']

/* Cinematic full-width hero: HD photo with a slow zoom + scroll parallax, navy veil, content slides in. */
function ServiceHero({ s, groups, a, name }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const Icon = MODE_ICON[s.slug] || s.icon
  const chips = groups[0]?.items.slice(0, 4).map(([t]) => t.split(' — ')[0]) || []
  return (
    <section ref={ref} className="relative isolate flex min-h-[640px] items-end overflow-hidden bg-[#061a3d] pb-12 pt-40 sm:min-h-[88vh] sm:pb-16">
      <motion.div style={reduced ? {} : { y }} className="absolute inset-0 -z-10">
        <motion.div
          initial={reduced ? false : { scale: 1.18 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <ServicePhoto s={s} priority sizes="100vw" />
        </motion.div>
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-[#061a3d]/95 via-[#061a3d]/65 to-[#061a3d]/10" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-[#061a3d]/90 to-transparent" />

      <div className="container-x w-full">
        <HeroSlide from="left" delay={0.1}>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-white/70">
            <Link to="/" className="hover:text-white">Home</Link><span>/</span>
            <Link to="/services" className="hover:text-white">Services</Link><span>/</span>
            <span className="font-semibold text-sky">{s.title}</span>
          </nav>
        </HeroSlide>
        <HeroSlide from="left" delay={0.2} className="mt-7 flex flex-wrap items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-sky ring-1 ring-white/20 backdrop-blur-md"><Icon size={22} /></span>
          {s.soon && <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-4 py-1.5 text-sm font-bold uppercase tracking-wider text-navy"><Clock size={14} /> Coming soon</span>}
        </HeroSlide>
        <MaskHeading as="h1" immediate delay={0.35} className="mt-5 max-w-4xl text-[clamp(2.8rem,7vw,6rem)] font-bold leading-[0.98] tracking-[-0.02em] !text-white" lines={[s.title]} />
        <HeroLine delay={0.8} className="mt-6" />
        <HeroSlide from="left" delay={0.6}><p className="mt-6 max-w-2xl text-[clamp(17px,1.4vw,20px)] leading-relaxed text-white/85">{s.intro}</p></HeroSlide>
        <HeroSlide from="up" delay={0.8} className="mt-8 flex flex-wrap gap-3">
          <Button to={s.soon ? '/contact' : `/quote?mode=${s.slug}`} variant="sky">{s.soon ? 'Enquire now' : `Get ${a} ${name} quote`}</Button>
          <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3 font-semibold text-white ring-1 ring-white/25 backdrop-blur-md transition hover:bg-white hover:text-navy">
            <WhatsAppIcon className="size-5 text-[#25D366]" /> WhatsApp us
          </a>
        </HeroSlide>
        {!s.soon && chips.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-2">
            {chips.map((c, i) => (
              <motion.span key={c} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 + i * 0.1, duration: 0.6 }} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white ring-1 ring-white/20 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-sky shadow-[0_0_8px_2px_rgba(8,168,228,.6)]" />{c}
              </motion.span>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

/* ---------- Feature sections ---------- */
const ease = [0.22, 1, 0.36, 1]
const ICON_RULES = [
  [/LCL/i, Boxes], [/FCL/i, Container], [/port to port/i, Anchor], [/door/i, Home], [/factory|dock/i, Factory],
  [/rate/i, BadgePercent], [/transit|time/i, Timer], [/charter|project/i, Plane], [/import|export/i, ArrowLeftRight],
  [/technolog/i, Cpu], [/order/i, PackageCheck], [/storage/i, Warehouse], [/location/i, MapPin],
  [/inventory/i, ClipboardList], [/secur/i, ShieldCheck],
]
const iconFor = (t) => ICON_RULES.find(([re]) => re.test(t))?.[1] || Check
const splitTitle = (t) => {
  const [code, rest] = t.split(/\s+[–—-]\s+/)
  return rest && code.length <= 4 ? { code, name: rest } : { code: null, name: t }
}
// Side photo for the first section (different from the hero photo).
const SIDE_IMG = { 'ocean-freight': IMG.heroShip, warehousing: IMG.warehouse }
const SPACE = 'py-10 sm:py-14'

function SectionHead({ g, s, dark = false, center = false }) {
  return (
    <div className={center ? 'mx-auto max-w-3xl text-center' : ''}>
      <Reveal><span className={`eyebrow ${center ? 'justify-center' : ''} ${dark ? '!text-sky' : ''}`}>{s.title}</span></Reveal>
      <MaskHeading className={`display-md mt-4 ${dark ? '!text-white' : ''}`} lines={[g.h]} />
      <motion.span aria-hidden initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, ease, delay: 0.2 }} className={`mt-4 block h-[4px] w-20 rounded-full bg-gradient-to-r from-sky to-[#2f72c0] ${center ? 'mx-auto origin-center' : 'origin-left'}`} />
      {g.text && <Reveal delay={0.1}><p className={`mt-4 text-lg ${dark ? 'text-white/75' : 'text-slate'}`}>{g.text}</p></Reveal>}
    </div>
  )
}

/* Photo + icon cards (first card highlighted in navy) */
function FeatureGrid({ g, s }) {
  const side = SIDE_IMG[s.slug] || s.img2
  return (
    <section className={SPACE}>
      <div className="container-x grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHead g={g} s={s} />
            {side && (
              <motion.div initial={{ clipPath: 'inset(100% 0 0 0)' }} whileInView={{ clipPath: 'inset(0% 0 0 0)' }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 1.2, ease }} className="relative mt-8 hidden overflow-hidden rounded-3xl shadow-[0_30px_60px_-30px_rgba(8,26,61,.5)] lg:block">
                <Img image={side} className="aspect-[4/3]" sizes="30vw" />
              </motion.div>
            )}
          </div>
        </div>
        <div className="grid content-start gap-5 sm:grid-cols-2 lg:col-span-8">
          {g.items.map(([t, d], i) => {
            const I = iconFor(t)
            const { name } = splitTitle(t)
            const hl = i === 0
            return (
              <motion.div
                key={t}
                initial={{ opacity: 0, y: 50, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.9, ease, delay: (i % 2) * 0.12 }}
                className={`group relative overflow-hidden rounded-3xl p-7 transition duration-500 hover:-translate-y-1.5 sm:p-8 ${hl ? 'bg-gradient-to-br from-[#061a3d] via-navy to-[#0b3a78] text-white shadow-[0_40px_80px_-40px_rgba(8,26,61,.7)]' : 'bg-white ring-1 ring-navy/10 hover:shadow-[0_30px_60px_-30px_rgba(8,26,61,.45)] hover:ring-sky/40'}`}
              >
                <span className={`relative grid h-14 w-14 place-items-center rounded-2xl transition duration-500 group-hover:rotate-6 group-hover:scale-110 ${hl ? 'bg-sky text-white' : 'bg-gradient-to-br from-navy to-sky-600 text-white'}`}><I size={24} /></span>
                <h3 className={`relative mt-6 text-xl font-semibold sm:text-[22px] ${hl ? '!text-white' : ''}`}>{name}</h3>
                <p className={`relative mt-2 text-[16.5px] leading-relaxed ${hl ? 'text-white/80' : 'text-slate'}`}>{d}</p>
                <span aria-hidden className="relative mt-6 block h-[3px] w-10 rounded-full bg-sky transition-all duration-500 group-hover:w-24" />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* Navy band with a connected flow (no numbers) */
function FlowSteps({ g, s }) {
  const reduced = useReducedMotion()
  return (
    <section className={`container-x ${SPACE}`}>
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[32px] bg-gradient-to-br from-[#061a3d] via-navy-900 to-[#0b3a78] py-10 text-white shadow-[0_50px_100px_-50px_rgba(8,26,61,.7)] sm:py-14">
      <div aria-hidden className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:22px_22px]" />
      <div className="relative px-6 sm:px-10">
        <SectionHead g={g} s={s} dark center />
        <div className="relative mt-10">
          {/* connecting line with a moving light */}
          <motion.div aria-hidden initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease, delay: 0.3 }} className="absolute left-[16%] right-[16%] top-10 hidden h-[2px] origin-left overflow-hidden bg-white/20 md:block">
            {!reduced && <motion.span className="absolute inset-y-0 w-1/4 bg-gradient-to-r from-transparent via-sky to-transparent" animate={{ left: ['-25%', '100%'] }} transition={{ duration: 3, repeat: Infinity, ease: 'linear' }} />}
          </motion.div>
          <ul className={`relative grid gap-6 ${g.items.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
            {g.items.map(([t, d], i) => {
              const I = iconFor(t)
              return (
                <motion.li
                  key={t}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.9, ease, delay: 0.2 + i * 0.18 }}
                  className="group relative flex flex-col items-center text-center"
                >
                  <motion.span
                    animate={reduced ? {} : { y: [0, -6, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
                    className="relative grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-br from-sky to-[#2f72c0] text-white shadow-[0_0_0_8px_rgba(8,168,228,.15),0_20px_40px_-15px_rgba(8,168,228,.8)]"
                  >
                    <I size={30} />
                  </motion.span>
                  <div className="mt-6 w-full flex-1 rounded-3xl bg-white/[0.07] p-6 ring-1 ring-white/10 backdrop-blur-sm transition duration-500 group-hover:-translate-y-1 group-hover:bg-white/[0.12] group-hover:ring-sky/40 sm:p-7">
                    <h3 className="font-display text-xl font-semibold !text-white sm:text-[22px]">{t}</h3>
                    <p className="mt-2 leading-relaxed text-white/75">{d}</p>
                  </div>
                  {i < g.items.length - 1 && <ArrowRight aria-hidden className="absolute -right-5 top-8 hidden text-sky md:block" size={22} />}
                </motion.li>
              )
            })}
          </ul>
        </div>
      </div>
      </div>
    </section>
  )
}

/* Big code tiles (EXW / FOB / CIF) that lift and fill on hover */
function CodeTiles({ g, s }) {
  return (
    <section className={SPACE}>
      <div className="container-x">
        <SectionHead g={g} s={s} />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {g.items.map(([t, d], i) => {
            const { code, name } = splitTitle(t)
            const I = iconFor(t)
            return (
              <motion.div
                key={t}
                initial={{ opacity: 0, rotateY: -25, x: -30 }}
                whileInView={{ opacity: 1, rotateY: 0, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 1, ease, delay: i * 0.15 }}
                style={{ transformPerspective: 1000 }}
                className="group relative overflow-hidden rounded-3xl bg-white p-8 ring-1 ring-navy/10 transition duration-500 hover:-translate-y-2 hover:shadow-[0_40px_80px_-40px_rgba(8,26,61,.55)]"
              >
                <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-gradient-to-t from-[#061a3d] via-navy to-[#1f3f86] transition-transform duration-500 ease-out group-hover:scale-y-100" />
                <div className="relative">
                  {code ? (
                    <p className="bg-gradient-to-r from-navy to-sky-600 bg-clip-text font-display text-[64px] font-bold leading-none text-transparent transition duration-500 group-hover:from-sky group-hover:to-white">{code}</p>
                  ) : (
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-sky-50 text-sky-600"><I size={24} /></span>
                  )}
                  <h3 className="mt-5 text-xl font-semibold transition duration-500 group-hover:!text-white">{name}</h3>
                  <p className="mt-2 leading-relaxed text-slate transition duration-500 group-hover:text-white/80">{d}</p>
                  <span aria-hidden className="mt-6 block h-[3px] w-10 rounded-full bg-sky transition-all duration-500 group-hover:w-full" />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// Pick a layout by section name, so hiding a section does not change the design of the others.
const layoutFor = (heading, index) => {
  if (/delivery options/i.test(heading)) return FlowSteps
  if (/incoterms/i.test(heading)) return CodeTiles
  return [FeatureGrid, FlowSteps, CodeTiles][index] || CodeTiles
}

/* Split "About this service" block: text + highlights on the left, a framed, floating video on the right. */
function ServiceFilm({ s, groups, a, name }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const vy = useTransform(scrollYProgress, [0, 1], reduced ? ['0%', '0%'] : ['6%', '-6%'])
  const Icon = MODE_ICON[s.slug] || s.icon || Ship
  const points = (groups[0]?.items || []).slice(0, 4).map(([t]) => t.split(' — ')[0])
  return (
    <section ref={ref} className="relative overflow-hidden py-14 sm:py-20">
      {/* soft background: dotted grid + light navy glow */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#ffffff_0%,#eef3fb_55%,#ffffff_100%)]" />
      <div aria-hidden className="absolute inset-0 -z-10 opacity-60 [background-image:radial-gradient(rgba(60,65,131,.14)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_70%_50%,black,transparent_70%)]" />
      <div aria-hidden className="absolute -right-32 top-10 -z-10 h-[420px] w-[420px] rounded-full bg-sky/20 blur-[110px]" />

      <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        {/* LEFT: content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease }}
          className="order-2 lg:order-1"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-navy/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-sky-600 ring-1 ring-navy/10">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sky" /> About this service
          </span>
          <h2 className="mt-5 font-display text-[clamp(2rem,3.4vw,3.2rem)] font-bold leading-[1.05] text-navy">
            {s.title}
            <span className="relative ml-3 inline-grid size-[1.1em] translate-y-[0.12em] place-items-center rounded-2xl bg-gradient-to-br from-navy to-[#2f4fa3] text-white shadow-[0_12px_30px_-10px_rgba(60,65,131,.8)]">
              <Icon className="size-[0.55em]" />
            </span>
          </h2>
          <span aria-hidden className="mt-5 block h-[3px] w-16 overflow-hidden rounded-full bg-navy/10">
            <motion.span className="block h-full w-full rounded-full bg-gradient-to-r from-navy to-sky" initial={{ x: '-100%' }} whileInView={{ x: 0 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.3, ease }} />
          </span>
          <p className="mt-6 text-[clamp(17px,1.35vw,20px)] leading-relaxed text-navy/80">
            {s.short.split(' ').map((w, k) => (
              <motion.span key={k} className="inline-block" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 + k * 0.025, duration: 0.5 }}>
                {w}&nbsp;
              </motion.span>
            ))}
          </p>

          {points.length > 0 && (
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {points.map((t, i) => (
                <motion.li
                  key={t}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.5, ease }}
                  className="group flex items-center gap-3 rounded-2xl bg-white px-4 py-3.5 text-[15px] font-semibold text-navy shadow-[0_10px_30px_-18px_rgba(8,26,61,.45)] ring-1 ring-navy/10 transition hover:-translate-y-0.5 hover:ring-sky/50"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-sky/15 text-sky-600 transition group-hover:bg-navy group-hover:text-white"><Check className="size-4" /></span>
                  {t}
                </motion.li>
              ))}
            </ul>
          )}

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button to={s.soon ? '/contact' : `/quote?mode=${s.slug}`}>{s.soon ? 'Enquire now' : `Get ${a} ${name} quote`}</Button>
            <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold text-navy ring-1 ring-navy/15 transition hover:bg-[#25D366] hover:text-white hover:ring-[#25D366]">
              <WhatsAppIcon className="size-5" /> Chat on WhatsApp
            </a>
          </div>
        </motion.div>

        {/* RIGHT: framed video */}
        <motion.div
          initial={{ opacity: 0, x: 40, rotate: 1.5 }}
          whileInView={{ opacity: 1, x: 0, rotate: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease }}
          className="relative order-1 mb-3 mr-3 sm:mb-6 sm:mr-6 lg:order-2"
        >
          {/* offset navy frame behind the video */}
          <div aria-hidden className="absolute -bottom-3 -right-3 left-6 top-6 rounded-[2rem] bg-gradient-to-br from-navy to-[#2f4fa3] sm:-bottom-6 sm:-right-6 sm:left-10 sm:top-10" />
          {/* dashed route ring */}
          <div aria-hidden className="absolute -left-5 -top-5 hidden size-28 rounded-full border-2 border-dashed border-sky/50 [animation:hero-spin_22s_linear_infinite] sm:block" />

          <motion.div style={{ y: vy }} className="relative overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-35px_rgba(8,26,61,.65)] ring-4 ring-white">
            <Video k={s.video} className="aspect-[4/3] lg:aspect-[5/4]" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061a3d]/45 via-transparent to-transparent" />
            <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 text-sm font-semibold text-navy shadow-lg backdrop-blur-md">
              <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" /> {s.title} in action
            </span>
          </motion.div>

          {/* floating badge */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.6, ease }}
            className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_20px_40px_-15px_rgba(8,26,61,.5)] ring-1 ring-navy/10 sm:left-8"
          >
            <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-navy to-[#2f4fa3] text-white"><Icon className="size-5" /></span>
            <span className="leading-tight">
              <span className="block text-xs font-semibold uppercase tracking-wider text-slate">Worldwide</span>
              <span className="block font-display text-base font-bold text-navy">Import &amp; Export</span>
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default function ServiceDetail() {
  const { slug } = useParams()
  const s = SERVICES.find((x) => x.slug === slug)
  const can3D = useCan3D()
  if (!s) return <NotFound />
  const name = s.title.toLowerCase()
  const a = /^[aeiou]/.test(name) ? 'an' : 'a'
  const groups = s.groups.filter((g) => !HIDDEN_GROUPS.includes(g.h))

  return (
    <>
      <Seo title={s.seoTitle} description={s.seoDesc} path={`/services/${s.slug}`} />
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: s.title,
          description: s.short,
          provider: { '@type': 'Organization', name: 'Shipal Line India Private Limited', url: 'https://www.shipal.in/' },
          areaServed: 'Worldwide',
        })}
      </script>
      <ServiceHero s={s} groups={groups} a={a} name={name} />

      {can3D && (
        <section className="container-x pt-8 sm:pt-12">
          <div className="relative mx-auto max-w-2xl overflow-hidden rounded-2xl border border-navy/10 bg-[linear-gradient(180deg,#f4f8fb_0%,#e3ecf4_100%)] shadow-[0_30px_70px_-40px_rgba(8,26,61,.45)]">
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 opacity-60 [background-image:linear-gradient(to_right,rgba(60,65,131,.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(60,65,131,.07)_1px,transparent_1px)] [background-size:36px_36px] [mask-image:linear-gradient(to_top,black,transparent)]" />
            <div className="pointer-events-none relative z-10 px-5 pt-5 sm:absolute sm:left-0 sm:top-0">
              <p className="font-display text-xl font-semibold text-navy sm:text-2xl">{s.title}</p>
            </div>
            <div className="relative h-[260px] sm:h-[360px]">
              <Suspense fallback={null}><ServiceStage slug={s.slug} /></Suspense>
            </div>
          </div>
        </section>
      )}

      {/* service film: content on one side, framed video on the other */}
      <ServiceFilm s={s} groups={groups} a={a} name={name} />

      {(s.why || s.closing) && (
        <section className="container-x pt-8 sm:pt-12">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#061a3d] via-navy to-[#0b3a78] p-8 text-white shadow-[0_40px_80px_-40px_rgba(8,26,61,.6)] sm:p-12">
              <Quote size={56} className="absolute right-8 top-6 text-sky/20" />
              <div className="relative grid gap-8 lg:grid-cols-2 lg:items-center">
                {s.why && <p className="text-[18px] leading-relaxed text-white/85">{s.why}</p>}
                {s.closing && <p className="font-display text-[clamp(1.3rem,2vw,1.7rem)] font-semibold leading-snug text-white lg:border-l lg:border-white/15 lg:pl-8">{s.closing}</p>}
              </div>
            </div>
          </Reveal>
        </section>
      )}

      {groups.map((g, gi) => {
        const Layout = layoutFor(g.h, gi)
        return <Layout key={g.h} g={g} s={s} />
      })}

      <CtaBand image={CTA_IMG[s.slug] || s.img2} title={`Planning ${a} ${name} shipment?`} muted="Share the details — we’ll come back with a quote." />
    </>
  )
}