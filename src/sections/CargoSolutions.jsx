import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Container, Snowflake, Boxes, Cog, Layers, Maximize2, ArrowUpRight } from 'lucide-react'
import { Reveal, MaskHeading } from '../components/ui.jsx'
import { CARGO } from '../data/site.js'

const ICONS = { Container, Snowflake, Boxes, Cog, Layers, Maximize2 }
const EASE = [0.22, 1, 0.36, 1]

// HD photos from Unsplash (free licence), used only in this section.
// To swap a photo, replace its "photo-…" id. If a photo fails to load, the local fallback is shown.
const u = (id, w) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`
const PHOTOS = {
  'Containerized Cargo': { id: 'photo-1759272548457-12b8580bfca7', fb: 'ships' }, // cargo ship being loaded at a port with cranes
  'Reefer Shipments': { id: 'photo-1713950653257-33abeea82b40', fb: 'containers' }, // blue and white shipping containers
  'Break Bulk': { id: 'photo-1784914183137-639150fe2abd', fb: 'port' }, // cranes lifting large pipes onto a cargo ship
  'Special Equipment': { id: 'photo-1784915477040-00969e627588', fb: 'customs' }, // large ship docked beside a massive crane
  'Flat Rack': { id: 'photo-1777181922137-53d605b2cec1', fb: 'portAerial' }, // excavator on a flatbed
  ODC: { id: 'photo-1709687854484-1a82157d3391', fb: 'portSunset' }, // oversized load on a large truck
  '20’ GP': { id: 'photo-1605732562742-3023a888e56e', fb: 'containers' }, // stacked orange containers against a blue sky
  '40’ HC': { id: 'photo-1573030889348-c6b0f8b15e40', fb: 'ocean' }, // architectural shot of a cargo container stack
}
const local = (k) => `${import.meta.env.BASE_URL}images/${k}.webp`

// The 6 cargo types, then the 2 standard containers.
const ITEMS = [
  ...CARGO.types.map((t) => ({ key: t.title, title: t.title, text: t.text, Icon: ICONS[t.icon] || Container, tag: 'Cargo type' })),
  ...CARGO.containers.map((c) => ({ key: c.code, title: c.code, text: `${c.name} — ${c.text}`, Icon: Container, tag: 'Standard container' })),
]

function Photo({ name }) {
  const p = PHOTOS[name] || { fb: 'containers' }
  const [failed, setFailed] = useState(!p.id)
  return (
    <img
      src={failed ? local(p.fb) : u(p.id, 1000)}
      srcSet={failed ? undefined : `${u(p.id, 600)} 600w, ${u(p.id, 1000)} 1000w, ${u(p.id, 1600)} 1600w`}
      sizes="(min-width:1024px) 300px, (min-width:640px) 45vw, 90vw"
      alt={name}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110"
    />
  )
}

function Card({ it, i }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, delay: (i % 4) * 0.1, ease: EASE }}
      whileHover={{ y: -8 }}
      className="group flex flex-col rounded-[24px] bg-[#061a3d] p-4 shadow-[0_24px_50px_-28px_rgba(8,26,61,.65)] transition-shadow duration-500 hover:shadow-[0_34px_70px_-30px_rgba(8,26,61,.8)]"
    >
      {/* photo, shown clearly with no dark layer on top */}
      <motion.div
        initial={{ clipPath: 'inset(0 0 100% 0 round 16px)' }}
        whileInView={{ clipPath: 'inset(0 0 0% 0 round 16px)' }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1.1, delay: 0.15 + (i % 4) * 0.1, ease: EASE }}
        className="relative aspect-[16/11] overflow-hidden rounded-2xl"
      >
        <Photo name={it.title} />
        <span className="absolute left-3 top-3 grid size-10 place-items-center rounded-xl bg-white/90 text-sky-600 shadow-md backdrop-blur-md transition-colors duration-300 group-hover:bg-sky group-hover:text-white"><it.Icon size={19} /></span>
      </motion.div>

      {/* content: navy background, white text */}
      <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
        <h3 className="font-display text-[22px] font-semibold leading-snug text-white">{it.title}</h3>
        <p className="mt-2 flex-1 text-[15px] leading-relaxed text-white/80">{it.text}</p>
        <Link to="/quote" className="mt-5 inline-flex w-fit items-center gap-1.5 text-[15px] font-semibold text-sky transition-colors hover:text-white">
          Get a quote <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </motion.article>
  )
}

/* Animated background: drifting glow blobs and a dotted grid. */

function SeaBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* drifting glows */}
      <motion.div className="absolute -left-40 top-0 h-[520px] w-[520px] rounded-full bg-sky/20 blur-[120px]" animate={{ x: [0, 120, 0], y: [0, 80, 0] }} transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.div className="absolute -right-40 bottom-0 h-[520px] w-[520px] rounded-full bg-navy/15 blur-[120px]" animate={{ x: [0, -140, 0], y: [0, -60, 0] }} transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.div className="absolute left-1/3 top-1/2 h-[360px] w-[360px] rounded-full bg-sky/10 blur-[100px]" animate={{ scale: [1, 1.25, 1] }} transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }} />

      {/* dotted grid that fades out at the edges */}
      <div className="absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" style={{ backgroundImage: 'radial-gradient(rgba(30,35,88,.16) 1.2px, transparent 1.2px)', backgroundSize: '26px 26px' }} />

    </div>
  )
}

export default function CargoSolutions() {
  return (
    <section className="relative overflow-hidden bg-mist py-24 sm:py-32">
      <SeaBackground />
      <div className="container-x relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal><span className="eyebrow">Cargo we handle</span></Reveal>
          <MaskHeading className="display-md mt-5 font-semibold text-navy" lines={['Complete Cargo Solutions', 'for Every Shipping Need']} />
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((it, i) => <Card key={it.key} it={it} i={i} />)}
        </div>
      </div>
    </section>
  )
}