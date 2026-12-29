import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Globe2, Cpu, Leaf, MapPin, CalendarDays, Ship } from 'lucide-react'
import { Button, Reveal } from '../components/ui.jsx'
import { ABOUT } from '../data/site.js'

const HL_ICONS = [Globe2, Cpu, Leaf]

const EASE = [0.22, 1, 0.36, 1]

export default function Intro() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], [-30, 30])
  const cardY = useTransform(scrollYProgress, [0, 1], [40, -40])
  return (
    <section ref={ref} className="container-x relative pb-24 pt-10 sm:pb-32 sm:pt-16">
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* ---------- text ---------- */}
        <div>
          <Reveal><span className="eyebrow">About Shipal</span></Reveal>
          <Reveal delay={0.05}>
            <h2 className="display-md mt-5 font-semibold text-navy">{ABOUT.heading}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 border-l-[3px] border-sky pl-5 text-lg font-medium leading-relaxed text-navy">{ABOUT.intro}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-5 text-base leading-relaxed text-slate">{ABOUT.paragraphs[0]}</p>
          </Reveal>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {ABOUT.highlights.map((h, i) => {
              const I = HL_ICONS[i] || Globe2
              return (
                <motion.div
                  key={h}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, delay: 0.2 + i * 0.12, ease: EASE }}
                  whileHover={{ y: -4 }}
                  className="group rounded-2xl border border-navy/10 bg-white p-4 shadow-[0_12px_30px_-20px_rgba(8,26,61,.35)] transition-colors hover:border-sky/40"
                >
                  <span className="grid size-10 place-items-center rounded-xl bg-sky-50 text-sky-600 transition-colors duration-300 group-hover:bg-sky group-hover:text-white"><I size={19} /></span>
                  <p className="mt-3 text-[15px] font-semibold leading-snug text-navy">{h}</p>
                </motion.div>
              )
            })}
          </div>
          <Reveal delay={0.25} className="mt-9"><Button to="/about" variant="primary">More about us</Button></Reveal>
        </div>

        {/* ---------- one animated photo ---------- */}
        <div className="relative mx-auto w-full max-w-[480px] lg:mx-0 lg:ml-auto">
          {/* soft glow + dashed route ring behind the photo */}
          <div aria-hidden className="absolute -inset-6 rounded-[40px] bg-[radial-gradient(closest-side,rgba(8,168,228,.22),transparent)] blur-2xl" />
          <motion.svg aria-hidden viewBox="0 0 200 200" className="absolute -right-6 -top-8 size-32 text-sky/60 sm:-right-10 sm:-top-10 sm:size-40" animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}>
            <circle cx="100" cy="100" r="90" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 8" />
            <circle cx="100" cy="10" r="5" fill="currentColor" />
          </motion.svg>

          <motion.div
            initial={{ clipPath: 'inset(12% 12% 12% 12% round 32px)', opacity: 0 }}
            whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 32px)', opacity: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1.3, ease: EASE }}
            className="relative overflow-hidden rounded-[32px] shadow-[0_40px_80px_-30px_rgba(8,26,61,.55)]"
          >
            <motion.div style={{ y: imgY }} className="scale-[1.08]">
              <motion.img
                src={`${import.meta.env.BASE_URL}images/portSunset.webp`}
                srcSet={`${import.meta.env.BASE_URL}images/portSunset-960.webp 960w, ${import.meta.env.BASE_URL}images/portSunset.webp 1920w`}
                sizes="(min-width:1024px) 480px, 90vw"
                alt="Cargo ship leaving port at sunset with container cranes behind"
                loading="lazy"
                decoding="async"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
                className="aspect-[6/5] w-full object-cover"
              />
            </motion.div>
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-900/70 via-navy-900/5 to-transparent" />
            {/* light sweep */}
            <motion.div aria-hidden className="absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent" initial={{ x: '-100%' }} whileInView={{ x: '400%' }} viewport={{ once: true }} transition={{ duration: 1.8, delay: 1, ease: 'easeInOut' }} />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white">
              <div>
                <p className="flex items-center gap-1.5 text-sm font-medium text-white/80"><MapPin size={15} /> Headquartered in Mumbai</p>
                <p className="mt-1 font-display text-2xl font-semibold">Enabling cargo worldwide</p>
              </div>
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white/15 backdrop-blur-md"><Ship size={22} /></span>
            </div>
          </motion.div>

          {/* floating badge */}
          <motion.div style={{ y: cardY }} className="absolute -left-2 top-8 sm:-left-10">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.7, ease: EASE }}
              className="flex items-center gap-3 rounded-2xl border border-white/70 bg-white/90 px-4 py-3 shadow-[0_20px_40px_-20px_rgba(8,26,61,.5)] backdrop-blur-md"
            >
              <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-navy to-sky-600 text-white"><CalendarDays size={18} /></span>
              <span>
                <span className="block font-display text-xl font-bold leading-none text-navy">Since 2021</span>
                <span className="mt-1 block text-[13px] font-medium text-slate">Trusted freight partner</span>
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}