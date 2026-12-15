import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../hooks/useMedia.js'

gsap.registerPlugin(ScrollTrigger)
const base = import.meta.env.BASE_URL

/*
  Cinematic transition: a small film window opens to full-bleed as you scroll,
  the two halves of the headline part, and a caption takes over.
  Film: aerial container-ship footage (public/videos/hero.mp4, Pexels licence).
*/
export default function CinematicFilm() {
  const root = useRef(null)
  const video = useRef(null)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    const v = video.current
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.05 })
    io.observe(v)
    if (reduced) return () => io.disconnect()
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.9 } })
      tl.fromTo('.cf-win', { clipPath: 'inset(28% 32% 28% 32%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.55 }, 0)
        .fromTo('.cf-vid', { scale: 1.35 }, { scale: 1, duration: 0.7 }, 0)
        .fromTo('.cf-l', { xPercent: 0 }, { xPercent: -70, autoAlpha: 0, duration: 0.45 }, 0.05)
        .fromTo('.cf-r', { xPercent: 0 }, { xPercent: 70, autoAlpha: 0, duration: 0.45 }, 0.05)
        .fromTo('.cf-cap', { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.18 }, 0.55)
        .fromTo('.cf-shade', { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0.5)
    }, root)
    return () => { ctx.revert(); io.disconnect() }
  }, [reduced])

  return (
    <section ref={root} className={reduced ? 'relative' : 'relative h-[260vh]'} aria-label="Shipal at sea">
      <div className={`${reduced ? '' : 'sticky top-0'} h-screen min-h-[560px] overflow-hidden bg-white`}>
        <div className="cf-win absolute inset-0 overflow-hidden bg-navy-900" style={reduced ? undefined : { clipPath: 'inset(28% 32% 28% 32%)' }}>
          <video
            ref={video}
            className="cf-vid h-full w-full object-cover"
            src={`${base}videos/hero.mp4`}
            poster={`${base}images/hero-960.webp`}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden
          />
          <div className="cf-shade absolute inset-0 bg-gradient-to-t from-navy-900/85 via-navy-900/20 to-transparent opacity-0" />
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-between px-5 font-display font-semibold tracking-[-0.01em] text-navy sm:px-10">
          <span className="cf-l text-[13vw] leading-none sm:text-[10vw]">From</span>
          <span className="cf-r text-[13vw] leading-none sm:text-[10vw]">Mumbai</span>
        </div>
        <div className="cf-cap invisible absolute inset-x-0 bottom-0 pb-14 sm:pb-20" style={reduced ? { visibility: 'visible' } : undefined}>
          <div className="container-x flex flex-col justify-between gap-6 text-white lg:flex-row lg:items-end">
            <h2 className="max-w-3xl font-display text-[clamp(2.2rem,5vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.01em] text-white">
              From Mumbai <span className="text-white/45">to destinations worldwide.</span>
            </h2>
            <p className="max-w-sm text-white/75">Sea freight for shipments of every size — share a container with LCL or book a dedicated one with FCL.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
