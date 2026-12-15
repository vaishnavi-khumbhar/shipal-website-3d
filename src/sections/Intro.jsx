import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Globe2, Cpu, Leaf } from 'lucide-react'
import WordReveal from '../animations/WordReveal.jsx'
import { Button, Img, Reveal } from '../components/ui.jsx'
import { IMG, ABOUT } from '../data/site.js'

const HL_ICONS = [Globe2, Cpu, Leaf]

// HD photos from Pexels (free licence). Change an id to swap a photo:
// the id is the number at the end of the photo's pexels.com link.
const PHOTOS = {
  big: { id: 25153797, alt: 'Container ship loaded with cargo at a harbour' },
  small: { id: 4570835, alt: 'Drone view of stacked shipping containers at a port' },
}
const pexels = (id, w) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}`

function PexelsImg({ id, alt, fallback, sizes, className = '' }) {
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)
  if (failed) return <Img image={fallback} sizes={sizes} className={className} />
  return (
    <div className={`img-fallback relative overflow-hidden ${className}`}>
      <img
        src={pexels(id, 1600)}
        srcSet={`${pexels(id, 800)} 800w, ${pexels(id, 1600)} 1600w, ${pexels(id, 2400)} 2400w`}
        sizes={sizes}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  )
}

export default function Intro() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], [80, -80])
  const y2 = useTransform(scrollYProgress, [0, 1], [-40, 120])
  return (
    <section ref={ref} className="container-x pb-24 pt-8 sm:pb-32 sm:pt-12">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal><span className="eyebrow">About Shipal</span></Reveal>
          <WordReveal as="h2" className="display-md mt-6 font-medium" text={`${ABOUT.heading}. ${ABOUT.intro}`} />
          <Reveal delay={0.05} className="mt-8 flex flex-wrap gap-2">
            {ABOUT.highlights.map((h, i) => {
              const I = HL_ICONS[i] || Globe2
              return (
                <span key={h} className="inline-flex items-center gap-2 rounded-full border border-navy/10 bg-white px-4 py-2 text-sm font-medium text-navy">
                  <I size={15} className="text-sky-600" /> {h}
                </span>
              )
            })}
          </Reveal>
          <Reveal delay={0.1} className="mt-10 grid max-w-2xl gap-6 sm:grid-cols-2">
            <p className="text-slate">{ABOUT.paragraphs[0]}</p>
            <p className="text-slate">{ABOUT.paragraphs[1]}</p>
          </Reveal>
          <Reveal delay={0.2} className="mt-10"><Button to="/about" variant="ghost">More about us</Button></Reveal>
        </div>
        <div className="relative h-[460px] sm:h-[560px] lg:col-span-5">
          <motion.div style={{ y: y1 }} className="absolute right-0 top-0 w-[78%]">
            <PexelsImg id={PHOTOS.big.id} alt={PHOTOS.big.alt} fallback={IMG.portSunrise} sizes="(min-width:1024px) 34vw, 80vw" className="aspect-[4/5] rounded-md shadow-2xl shadow-navy/20" />
          </motion.div>
          <motion.div style={{ y: y2 }} className="absolute bottom-0 left-0 w-[52%]">
            <PexelsImg id={PHOTOS.small.id} alt={PHOTOS.small.alt} fallback={IMG.containersAerial} sizes="(min-width:1024px) 22vw, 50vw" className="aspect-square rounded-md border-[6px] border-white shadow-2xl shadow-navy/25" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}