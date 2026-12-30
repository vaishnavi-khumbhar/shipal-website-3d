import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { MaskHeading, Reveal, Img } from '../components/ui.jsx'
import { PROCESS } from '../data/site.js'

const pics = PROCESS.map((p) => p.img)

// "How freight moves": the step nearest the middle of the screen lights up, the photo follows.
export default function Process() {
  const [active, setActive] = useState(0)
  const steps = useRef([])
  const wrap = useRef(null)
  const { scrollYProgress } = useScroll({ target: wrap, offset: ['start 60%', 'end 60%'] })
  const line = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.i))),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    steps.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section className="container-x py-24 sm:py-32">
      <div className="max-w-3xl lg:max-w-none">
        <Reveal><span className="eyebrow">Process</span></Reveal>
        <MaskHeading className="mt-5 text-[clamp(2.1rem,7vw,3rem)] font-bold leading-[1.05] tracking-[-0.02em] text-navy lg:whitespace-nowrap lg:text-[clamp(2.4rem,3.9vw,4rem)]" lines={['How freight moves from dock to door.']} />
      </div>
      <div className="mt-16 grid gap-12 lg:grid-cols-12">
        <div ref={wrap} className="relative lg:col-span-6">
          <div className="absolute bottom-6 left-[19px] top-6 w-px bg-navy/10" aria-hidden>
            <motion.div className="w-px bg-gradient-to-b from-sky to-navy" style={{ height: line }} />
          </div>
          <ol>
            {PROCESS.map((p, i) => (
              <li key={p.t} ref={(el) => (steps.current[i] = el)} data-i={i} className="relative flex gap-6 py-8 sm:py-12">
                <span className={`relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 font-display text-sm font-semibold transition-all duration-500 ${active >= i ? 'border-sky bg-sky text-white shadow-[0_0_0_8px_rgba(8,168,228,.15)]' : 'border-navy/15 bg-white text-navy/40'}`}>
                  {i + 1}
                </span>
                <div className={`transition-all duration-500 ${active === i ? 'opacity-100' : 'opacity-40'}`}>
                  <h3 className="font-display text-2xl font-semibold sm:text-3xl">{p.t}</h3>
                  <p className="mt-3 max-w-md text-slate">{p.d}</p>
                  <div className="mt-5 overflow-hidden rounded-md lg:hidden">
                    <Img image={pics[i]} className="aspect-[16/10]" sizes="100vw" />
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="hidden lg:col-span-6 lg:block">
          <div className="sticky top-28 h-[calc(100vh-9rem)] max-h-[720px] overflow-hidden rounded-md bg-navy-900 shadow-2xl shadow-navy/25">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={active}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.12, clipPath: 'inset(100% 0 0 0)' }}
                animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0 0 0)' }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              >
                <Img image={pics[active]} className="h-full" sizes="50vw" />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-8 text-white">
              <p className="font-display text-2xl font-semibold">{PROCESS[active].t}</p>
              <p className="font-display text-5xl font-bold text-white/25">{active + 1}/{PROCESS.length}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}