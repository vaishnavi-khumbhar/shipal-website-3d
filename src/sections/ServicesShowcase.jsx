import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock3 } from 'lucide-react'
import { MaskHeading, Reveal, Img } from '../components/ui.jsx'
import { SERVICES } from '../data/site.js'

const EASE = [0.22, 1, 0.36, 1]
const N = SERVICES.length

// slide-in / slide-out depending on the direction (1 = next, -1 = previous)
const slide = {
  enter: (dir) => ({ opacity: 0, x: dir * 120 }),
  center: { opacity: 1, x: 0 },
  exit: (dir) => ({ opacity: 0, x: dir * -120 }),
}

// One HD photo per service. Ocean and warehousing photos are in public/images;
// air is from Unsplash (free licence). If a photo can't load, the site's own photo is shown.
const us = (id, w) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`
const hd = (id, pos = 'center') => ({ src: us(id, 1600), srcSet: [900, 1600, 2400].map((w) => `${us(id, w)} ${w}w`).join(', '), pos })
const local = (file, pos = 'center') => ({ src: `${import.meta.env.BASE_URL}images/${file}`, pos })
const PHOTOS = {
  'ocean-freight': local('svc-ocean.png'), // aerial view of a container ship (public/images/svc-ocean.png)
  'air-freight': hd('photo-1787289434954-795edf0255b7'), // cargo airplane against a bright orange sky
  warehousing: local('svc-warehouse.png', 'center 60%'), // forklift in a modern warehouse (public/images/svc-warehouse.png)
}

function SlidePhoto({ slug, alt, fallback }) {
  const p = PHOTOS[slug]
  const [failed, setFailed] = useState(false)
  if (!p || failed) return <Img image={fallback} className="h-[240px] sm:h-[340px] lg:h-[420px]" sizes="(min-width:1100px) 1060px, 100vw" />
  return (
    <img
      src={p.src}
      srcSet={p.srcSet}
      sizes="(min-width:1100px) 1060px, 100vw"
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      style={{ objectPosition: p.pos }}
      className="h-[240px] w-full object-cover sm:h-[340px] lg:h-[420px]"
    />
  )
}

function NavButton({ dir, onClick, className = '' }) {
  const Icon = dir < 0 ? ArrowLeft : ArrowRight
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir < 0 ? 'Previous service' : 'Next service'}
      className={`group grid size-14 place-items-center rounded-full border border-navy/15 bg-white text-navy shadow-[0_14px_30px_-14px_rgba(8,26,61,.45)] transition duration-300 hover:border-navy hover:bg-navy hover:text-white ${className}`}
    >
      <Icon size={22} className={`transition-transform duration-300 ${dir < 0 ? 'group-hover:-translate-x-0.5' : 'group-hover:translate-x-0.5'}`} />
    </button>
  )
}

export default function ServicesShowcase() {
  const [[idx, dir], setState] = useState([0, 1])
  const go = (d) => setState(([i]) => [(i + d + N) % N, d])
  const s = SERVICES[idx]

  // keyboard arrows move the slider when it has focus
  const onKey = (e) => {
    if (e.key === 'ArrowRight') go(1)
    if (e.key === 'ArrowLeft') go(-1)
  }

  return (
    <section className="relative overflow-hidden bg-white pb-16 pt-8 sm:py-32">
      <div className="container-x">
        {/* heading row */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal><span className="eyebrow">What we do</span></Reveal>
            <MaskHeading className="mt-4 text-[clamp(1.9rem,6vw,2.6rem)] font-semibold leading-[1.08] tracking-[-0.01em] text-navy lg:whitespace-nowrap lg:text-[clamp(1.9rem,2.75vw,2.9rem)]" lines={['Comprehensive Freight Solutions. One Trusted Partner!']} />
            <motion.span aria-hidden initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }} className="mt-5 block h-[4px] w-24 origin-left rounded-full bg-gradient-to-r from-navy to-sky" />
          </div>
          <Reveal delay={0.1} className="flex items-center gap-4">
            <NavButton dir={-1} onClick={() => go(-1)} />
            <NavButton dir={1} onClick={() => go(1)} />
          </Reveal>
        </div>

        {/* slider */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: EASE }}
          className="relative mx-auto mt-12 max-w-[1100px]"
          tabIndex={0}
          onKeyDown={onKey}
          role="region"
          aria-roledescription="carousel"
          aria-label="Our services"
        >
          <div className="relative overflow-hidden rounded-[32px] border border-navy/10 bg-white shadow-[0_40px_90px_-40px_rgba(8,26,61,.45)]">
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <motion.article
                key={s.slug}
                custom={dir}
                variants={slide}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.7, ease: EASE }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.15}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -70) go(1)
                  else if (info.offset.x > 70) go(-1)
                }}
                className="cursor-grab active:cursor-grabbing"
              >
                {/* 1. service name */}
                <div className="flex flex-wrap items-center justify-between gap-4 px-6 pb-6 pt-7 sm:px-10 sm:pt-9">
                  <div className="flex items-center gap-4">
                    <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-sky to-[#0a6fb5] text-white shadow-[0_14px_30px_-12px_rgba(8,168,228,.8)]"><s.icon size={26} /></span>
                    <div>
                      <span className="text-sm font-medium text-sky-600">{s.tagline}</span>
                      <h3 className="mt-0.5 font-display text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-none text-navy">{s.title}</h3>
                    </div>
                  </div>
                  {s.soon && (
                    <span className="inline-flex items-center gap-2 rounded-full bg-sky px-4 py-2 text-sm font-semibold uppercase tracking-wider text-white shadow-[0_10px_24px_-10px_rgba(8,168,228,.9)]">
                      <Clock3 size={15} /> Coming soon
                    </span>
                  )}
                </div>

                {/* 2. photo */}
                <div className="relative mx-4 overflow-hidden rounded-[24px] sm:mx-6">
                  <motion.div initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 1.6, ease: EASE }}>
                    <SlidePhoto slug={s.slug} alt={s.title} fallback={s.img} />
                  </motion.div>
                  {s.soon && <div aria-hidden className="absolute inset-0 bg-navy/20" />}
                </div>

                {/* 3. content on navy */}
                <div className="mx-4 mb-4 mt-4 grid gap-6 rounded-[24px] bg-gradient-to-br from-navy to-[#0b4a8f] px-6 pb-8 pt-7 sm:mx-6 sm:mb-6 sm:px-9 sm:pb-9 lg:grid-cols-12 lg:items-end">
                  <div className="lg:col-span-8">
                    <p className="max-w-2xl text-[16.5px] leading-relaxed text-white/85">{s.short}</p>
                    {s.groups?.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {s.groups.slice(0, 4).map((g) => (
                          <span key={g.h} className="rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-sm font-medium text-white/90">{g.h}</span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                    {s.soon ? (
                      <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[15px] font-semibold text-navy transition hover:bg-sky hover:text-white">Ask us about it <ArrowUpRight size={16} /></Link>
                    ) : (
                      <>
                        <Link to={`/services/${s.slug}`} className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[15px] font-semibold text-navy transition hover:bg-sky hover:text-white">Learn more <ArrowUpRight size={16} /></Link>
                        <Link to="/quote" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-[15px] font-semibold text-white transition hover:border-sky hover:text-sky">Get a quote</Link>
                      </>
                    )}
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          {/* side buttons beside the photo on wide screens */}
          <NavButton dir={-1} onClick={() => go(-1)} className="absolute -left-7 top-1/2 hidden -translate-y-1/2 xl:grid" />
          <NavButton dir={1} onClick={() => go(1)} className="absolute -right-7 top-1/2 hidden -translate-y-1/2 xl:grid" />

        </motion.div>
      </div>
    </section>
  )
}