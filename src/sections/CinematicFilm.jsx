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
// rising bubbles: [left %, duration s, delay s, size px]
const BUBBLES = [[8, 9, 0, 10], [18, 12, 3, 6], [27, 10, 6, 14], [39, 13, 1, 8], [52, 11, 4, 12], [63, 14, 7, 6], [74, 10, 2, 16], [86, 12, 5, 8], [93, 9, 8, 10]]

export default function CinematicFilm() {
  const root = useRef(null)
  const video = useRef(null)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    const v = video.current
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.05 })
    io.observe(v)
    if (reduced) return () => io.disconnect()
    const mobile = window.matchMedia('(max-width: 639px)').matches
    // the film starts as a small rounded window between the two words
    const start = mobile ? 'inset(30% 6% 30% 6% round 24px)' : 'inset(26% 37.2% 26% 28.8% round 32px)'
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.9 } })
      tl.fromTo('.cf-door-l', { rotateY: 0 }, { rotateY: 115, duration: 0.17, ease: 'power1.in' }, 0)
        .fromTo('.cf-door-r', { rotateY: 0 }, { rotateY: -115, duration: 0.17, ease: 'power1.in' }, 0)
        .to('.cf-doors', { autoAlpha: 0, duration: 0.05 }, 0.16)
        .fromTo('.cf-win', { clipPath: start }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 0.5 }, 0.18)
        .fromTo('.cf-vid', { scale: 1.35 }, { scale: 1, duration: 0.7 }, 0)
        .fromTo('.cf-l', mobile ? { yPercent: 0 } : { xPercent: 0 }, { ...(mobile ? { yPercent: -120 } : { xPercent: -60 }), autoAlpha: 0, duration: 0.4 }, 0.2)
        .fromTo('.cf-r', mobile ? { yPercent: 0 } : { xPercent: 0 }, { ...(mobile ? { yPercent: 120 } : { xPercent: 60 }), autoAlpha: 0, duration: 0.4 }, 0.2)
        .fromTo('.cf-hint', { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.12 }, 0.02)
        .fromTo('.cf-cap', { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.18 }, 0.62)
        .fromTo('.cf-shade', { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0.55)
        .fromTo('.cf-sea', { opacity: 0 }, { opacity: 1, duration: 0.15 }, 0.5)
    }, root)
    return () => { ctx.revert(); io.disconnect() }
  }, [reduced])

  return (
    <section ref={root} className={reduced ? 'relative' : 'relative h-[260vh]'} aria-label="Shipal at sea">
      <div className={`${reduced ? '' : 'sticky top-0'} h-screen min-h-[560px] overflow-hidden bg-mist`}>
        {/* soft background behind the film window */}
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#ffffff_0%,#eef4fb_55%,#e2edf7_100%)]" />
        <div aria-hidden className="absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_70%)]" style={{ backgroundImage: 'radial-gradient(rgba(30,35,88,.16) 1.2px, transparent 1.2px)', backgroundSize: '26px 26px' }} />
        <div className="cf-win absolute inset-0 overflow-hidden bg-navy-900" style={reduced ? undefined : { clipPath: 'inset(26% 37.2% 26% 28.8% round 32px)' }}>
          <video
            ref={video}
            className="cf-vid h-full w-full object-cover [filter:saturate(1.15)_contrast(1.06)]"
            src={`${base}videos/port.mp4`}
            poster={`${base}images/portAerial-960.webp`}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden
          />
          <div className="cf-shade absolute inset-0 bg-gradient-to-t from-navy-900/85 via-navy-900/20 to-transparent opacity-0" />
          {/* "into the sea": caustic light and rising bubbles once the film is full screen */}
          <div aria-hidden className="cf-sea pointer-events-none absolute inset-0 opacity-0">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-10%,rgba(95,208,255,.35),transparent_55%)] mix-blend-screen" />
            <div className="absolute inset-0 animate-[caustic_9s_ease-in-out_infinite_alternate] bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,.10)_0,transparent_18%),radial-gradient(circle_at_70%_20%,rgba(255,255,255,.08)_0,transparent_15%),radial-gradient(circle_at_45%_60%,rgba(255,255,255,.06)_0,transparent_20%)] mix-blend-overlay" />
            {BUBBLES.map(([l, d, s2, sz], i) => (
              <span key={i} className="absolute bottom-[-20px] rounded-full border border-white/50 bg-white/15" style={{ left: `${l}%`, width: sz, height: sz, animation: `bubble ${d}s linear ${s2}s infinite` }} />
            ))}
          </div>
        </div>
        {/* container doors over the film window: they swing open as you scroll */}
        {!reduced && (
          <div aria-hidden className="cf-doors pointer-events-none absolute inset-x-[6%] inset-y-[30%] flex [perspective:1400px] sm:bottom-[26%] sm:left-[28.8%] sm:right-[37.2%] sm:top-[26%]">
            {['l', 'r'].map((side) => (
              <div
                key={side}
                className={`cf-door-${side} relative h-full w-1/2 overflow-hidden bg-[linear-gradient(90deg,#1e2358_0px,#28306e_7px,#1e2358_14px)] [background-size:14px_100%] [backface-visibility:hidden] ${side === 'l' ? 'origin-left rounded-l-[24px] border-r border-black/30 sm:rounded-l-[32px]' : 'origin-right rounded-r-[24px] border-l border-white/10 sm:rounded-r-[32px]'}`}
              >
                {/* frame, locking bars and handles */}
                <div className="absolute inset-2 rounded-[18px] border-2 border-white/10 sm:rounded-[26px]" />
                {[30, 62].map((x) => (
                  <div key={x} className="absolute inset-y-3 w-[6px] rounded-full bg-gradient-to-b from-[#9aa3c7] via-[#d7dcef] to-[#9aa3c7] shadow-[0_0_6px_rgba(0,0,0,.4)]" style={{ [side === 'l' ? 'left' : 'right']: `${x}%` }}>
                    <span className="absolute left-1/2 top-[52%] h-3 w-7 -translate-x-1/2 rounded-sm bg-[#c9cfe6] shadow" />
                  </div>
                ))}
                {/* SHIPAL on the doors (split across the seam) */}
                <span className={`absolute top-[18%] font-display text-[clamp(1.1rem,2.2vw,2rem)] font-bold tracking-[0.18em] text-white/90 ${side === 'l' ? 'right-1' : 'left-1.5'}`}>{side === 'l' ? 'SHI' : 'PAL'}</span>
                {side === 'r' && <span className="absolute bottom-[14%] left-3 rounded bg-white/90 px-2 py-1 font-mono text-[10px] font-bold text-navy sm:text-xs">SHPU 202105 · 40’HC</span>}
              </div>
            ))}
          </div>
        )}
        {/* the two words: left/right of the window on desktop, above/below it on phones */}
        <div aria-hidden className="pointer-events-none absolute inset-0 font-display font-semibold leading-none tracking-[-0.02em]">
          <span className="cf-l absolute left-1/2 top-[29%] -translate-x-1/2 -translate-y-full bg-gradient-to-r from-navy to-[#2b3a8f] bg-clip-text pb-2 text-[17vw] text-transparent sm:left-auto sm:right-[73.7%] sm:top-1/2 sm:translate-x-0 sm:-translate-y-1/2 sm:pb-0 sm:text-[6.8vw]">From</span>
          <span className="cf-r absolute bottom-[29%] left-1/2 -translate-x-1/2 translate-y-full bg-gradient-to-r from-[#2b3a8f] to-sky bg-clip-text pt-2 text-[17vw] text-transparent sm:bottom-auto sm:left-[65.3%] sm:top-1/2 sm:translate-x-0 sm:-translate-y-1/2 sm:pt-0 sm:text-[6.8vw]">Mumbai</span>
          <span className="cf-hint absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-sm font-medium tracking-wide text-slate sm:flex">
            <span className="h-px w-8 bg-sky" /> To destinations worldwide <span className="h-px w-8 bg-sky" />
          </span>
        </div>
        <div className="cf-cap invisible absolute inset-x-0 bottom-0 pb-14 sm:pb-20" style={reduced ? { visibility: 'visible' } : undefined}>
          <div className="container-x flex flex-col justify-between gap-6 text-white lg:flex-row lg:items-end">
            <h2 className="max-w-3xl font-display text-[clamp(2.2rem,5vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.01em] text-white">
              From Mumbai <span>to destinations worldwide.</span>
            </h2>
            <p className="max-w-sm text-white/75">Sea freight for shipments of every size — share a container with LCL or book a dedicated one with FCL.</p>
          </div>
        </div>
      </div>
    </section>
  )
}