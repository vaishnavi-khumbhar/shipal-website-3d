import { motion } from 'framer-motion'
import { Container, Snowflake, Boxes, Cog, Layers, Maximize2 } from 'lucide-react'
import { Reveal, MaskHeading, Button } from '../components/ui.jsx'
import { CARGO } from '../data/site.js'

const ICONS = { Container, Snowflake, Boxes, Cog, Layers, Maximize2 }

/* Side view of a shipping container, drawn in SVG. 40' HC is longer and taller than 20' GP. */
function ContainerArt({ len }) {
  const long = len === 40
  const w = long ? 300 : 160
  const h = long ? 92 : 80
  const ribs = Math.round(w / 12)
  return (
    <svg viewBox={`0 0 ${w + 8} ${h + 18}`} className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`cb${len}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d4a95" />
          <stop offset="1" stopColor="#0a2a57" />
        </linearGradient>
      </defs>
      <ellipse cx={(w + 8) / 2} cy={h + 12} rx={w / 2} ry="4" fill="#0a2a57" opacity=".15" />
      <rect x="4" y="4" width={w} height={h} rx="3" fill={`url(#cb${len})`} />
      {Array.from({ length: ribs }).map((_, i) => (
        <rect key={i} x={10 + i * 12} y="10" width="5" height={h - 12} rx="1" fill="#ffffff" opacity=".08" />
      ))}
      <rect x="4" y="4" width={w} height="6" fill="#08a8e4" opacity=".9" />
      <rect x="4" y={h - 2} width={w} height="6" fill="#061a3d" />
      <text x={(w + 8) / 2} y={h / 2 + 12} textAnchor="middle" fill="#fff" fontFamily="inherit" fontWeight="700" fontSize={long ? 26 : 22} letterSpacing="3" opacity=".95">SHIPAL</text>
      <text x={w - 8} y={h - 10} textAnchor="end" fill="#7fe0ff" fontFamily="inherit" fontWeight="600" fontSize="11">{long ? "40' HC" : "20' GP"}</text>
    </svg>
  )
}

export default function CargoSolutions() {
  return (
    <section className="relative overflow-hidden bg-mist py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-10 h-[460px] w-[460px] rounded-full bg-sky/15 blur-[120px]" />
      <div className="container-x relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal><span className="eyebrow">Cargo we handle</span></Reveal>
            <MaskHeading
              className="display-md mt-5"
              lines={['Complete Cargo Solutions', <span key="c" className="muted-tail">for Every Shipping Need</span>]}
            />
          </div>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="lead">{CARGO.intro}</p>
          </Reveal>
        </div>

        <Reveal delay={0.05} className="mt-8 max-w-4xl">
          <p className="text-[17px] leading-relaxed text-slate">{CARGO.text}</p>
        </Reveal>

        {/* cargo types */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CARGO.types.map((t, i) => {
            const I = ICONS[t.icon] || Container
            return (
              <Reveal key={t.title} delay={i * 0.06}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-navy/10 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-sky/40 hover:shadow-[0_30px_60px_-30px_rgba(8,26,61,.35)]">
                  <span aria-hidden className="absolute right-4 top-2 font-display text-[64px] font-bold leading-none text-navy/[0.04] transition group-hover:text-sky/10">{String(i + 1).padStart(2, '0')}</span>
                  <span className="relative grid h-12 w-12 place-items-center rounded-xl bg-sky-50 text-sky-600 transition duration-300 group-hover:bg-sky group-hover:text-white">
                    <I size={22} />
                  </span>
                  <h3 className="relative mt-5 font-display text-xl font-semibold text-navy">{t.title}</h3>
                  <p className="relative mt-2 text-slate">{t.text}</p>
                  <span aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-sky to-[#2f72c0] transition-transform duration-500 group-hover:scale-x-100" />
                </div>
              </Reveal>
            )
          })}
        </div>

        {/* standard containers */}
        <div className="mt-6 grid gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="flex h-full flex-col justify-between gap-6 rounded-2xl bg-gradient-to-br from-[#061a3d] via-navy-900 to-[#0b3a78] p-7 text-white">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.18em] text-sky">Standard containers</p>
                <p className="mt-3 font-display text-2xl font-semibold leading-snug">20’ GP and 40’ HC container shipping for businesses across global markets.</p>
              </div>
              <Button to="/quote" variant="sky" className="w-fit">Get a quote</Button>
            </div>
          </Reveal>
          {CARGO.containers.map((c, i) => (
            <Reveal key={c.code} delay={0.1 + i * 0.08} className="lg:col-span-4">
              <div className="flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-7">
                <motion.div
                  className="flex h-28 items-end overflow-hidden"
                  initial="off"
                  whileInView="on"
                  viewport={{ once: true, margin: '-40px' }}
                >
                  <motion.div
                    className={c.len === 40 ? 'h-full w-full' : 'h-[84%] w-[58%]'}
                    variants={{ off: { x: '-110%', opacity: 0 }, on: { x: '0%', opacity: 1 } }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 + i * 0.15 }}
                  >
                    <ContainerArt len={c.len} />
                  </motion.div>
                </motion.div>
                <div className="mt-5 flex items-baseline gap-3">
                  <span className="font-display text-3xl font-bold text-navy">{c.code}</span>
                  <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sky-600">{c.name}</span>
                </div>
                <p className="mt-2 text-slate">{c.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}