import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import { MaskHeading, Reveal, Img, Button } from '../components/ui.jsx'
import { SERVICES, REEFER } from '../data/site.js'
import { useMedia, useReducedMotion } from '../hooks/useMedia.js'

gsap.registerPlugin(ScrollTrigger)


/*
  Pinned horizontal rail of service cards with HD Pexels photography
  (responsive srcset up to 2200px wide) that zooms gently on hover.
*/
export default function ServicesShowcase() {
  const root = useRef(null)
  const track = useRef(null)
  const wide = useMedia('(min-width: 1024px)')
  const reduced = useReducedMotion()
  const pinned = wide && !reduced

  useLayoutEffect(() => {
    if (!pinned) return
    const ctx = gsap.context(() => {
      const dist = () => track.current.scrollWidth - window.innerWidth + 96
      gsap.to(track.current, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true },
      })
    }, root)
    return () => ctx.revert()
  }, [pinned])

  return (
    <section ref={root} className="relative overflow-hidden bg-white py-20 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:pb-6 lg:pt-24">
      <div className="container-x flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Reveal><span className="eyebrow">What we do</span></Reveal>
          <MaskHeading className="mt-3 text-[clamp(1.9rem,min(3.4vw,6.4vh),3.6rem)] font-semibold leading-[1] tracking-[-0.01em]" lines={[<span key="t">Five freight services. <span className="muted-tail">One partner behind them.</span></span>]} />
        </div>
        <Reveal delay={0.15} className="flex items-center gap-6">
          <Button to="/services" variant="ghost">All services</Button>
        </Reveal>
      </div>

      <div
        ref={track}
        className={`mt-10 flex gap-4 px-5 sm:px-8 lg:mt-8 lg:w-max lg:px-12 ${pinned ? '' : 'snap-x snap-mandatory overflow-x-auto pb-4 [scrollbar-width:none]'}`}
      >
        {SERVICES.map((s, i) => <ServiceCard key={s.slug} s={s} i={i} />)}
        <div className="flex h-[520px] w-[82vw] shrink-0 snap-start flex-col justify-between rounded-md bg-navy-900 p-8 text-white sm:w-[360px] lg:h-[calc(100vh-215px)] lg:min-h-[340px] lg:max-h-[680px] lg:w-[24vw]">
          <REEFER.icon size={28} className="text-sky" />
          <div>
            <p className="text-sm text-sky">Also available</p>
            <h3 className="mt-2 font-display text-3xl font-semibold text-white">{REEFER.title}</h3>
            <p className="mt-3 text-white/70">{REEFER.short}</p>
            <Link to="/quote?mode=reefer" className="mt-6 inline-flex items-center gap-2 font-medium text-sky hover:text-white">Request reefer rates <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </div>
    </section>
  )
}

function ServiceCard({ s, i }) {
  return (
    <Link
      to={`/services/${s.slug}`}
      className="group relative block h-[520px] w-[82vw] shrink-0 snap-start overflow-hidden rounded-md bg-navy-900 transition-shadow duration-500 hover:shadow-[0_40px_80px_-35px_rgba(30,35,88,.6)] sm:w-[400px] lg:h-[calc(100vh-215px)] lg:min-h-[340px] lg:max-h-[680px] lg:w-[30vw] lg:max-w-[480px]"
    >
      {/* full-height HD photograph */}
      <Img
        image={s.img}
        className="absolute inset-0"
        sizes="(min-width:1024px) 34vw, (min-width:640px) 420px, 82vw"
        imgClassName="transition-transform duration-[1.6s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-900/95 via-navy-900/25 to-transparent" />
      <div aria-hidden className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-navy-900/35 to-transparent" />
      <span className="absolute left-5 top-5 rounded-sm bg-white/90 px-2 py-0.5 font-display text-sm font-medium text-navy backdrop-blur">{String(i + 1).padStart(2, '0')} / 05</span>
      <span className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white text-navy transition duration-500 group-hover:rotate-45 group-hover:bg-sky group-hover:text-white"><ArrowUpRight size={18} /></span>
      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
        <h3 className="font-display text-3xl font-semibold text-white sm:text-[2.1rem]">{s.title}</h3>
        <p className="mt-2 line-clamp-2 max-w-sm text-white/80">{s.short}</p>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-sky">Learn more <span className="h-px w-8 bg-sky transition-all duration-500 group-hover:w-16" /></span>
      </div>
    </Link>
  )
}
