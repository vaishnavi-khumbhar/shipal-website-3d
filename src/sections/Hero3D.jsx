import { Suspense, lazy, useLayoutEffect, useRef, useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { useProgress } from '@react-three/drei'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Button, MaskHeading, Img } from '../components/ui.jsx'
import { IMG, COMPANY, img, imgSet } from '../data/site.js'
import { useCan3D, useIsMobile, useReducedMotion } from '../hooks/useMedia.js'
import { useInViewFrameloop } from '../three/useInViewFrameloop.js'

gsap.registerPlugin(ScrollTrigger)
const HeroWorld = lazy(() => import('../three/HeroWorld.jsx'))

function Loader() {
  const { progress, active } = useProgress()
  const [gone, setGone] = useState(false)
  const done = !active && progress >= 100
  useEffect(() => {
    if (done) { const t = setTimeout(() => setGone(true), 1200); return () => clearTimeout(t) }
  }, [done])
  if (gone) return null
  // Shows the hero photo straight away while the 3D scene loads, then fades into it.
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 transition-opacity duration-[1100ms] ease-out ${done ? 'opacity-0' : 'opacity-100'}`}>
      <img
        src={img('hero')}
        srcSet={imgSet('hero')}
        sizes="100vw"
        alt=""
        fetchpriority="high"
        loading="eager"
        decoding="async"
        className={`h-full w-full object-cover transition-transform duration-[2400ms] ease-out ${done ? 'scale-105' : 'scale-100'}`}
      />
      <div className="absolute inset-x-0 bottom-0 h-[2px] bg-white/10">
        <div className="h-full bg-sky transition-[width] duration-500" style={{ width: `${Math.max(progress, 8)}%` }} />
      </div>
    </div>
  )
}

/*
  Full-screen pinned 3D hero. Scrolling drives the camera along a path around
  the ship (GSAP ScrollTrigger → progress ref → CameraRig) and finally lifts a
  branded container out of the stack. Copy chapters fade in and out on the
  same timeline.
*/
export default function Hero3D() {
  const root = useRef(null)
  const progress = useRef(0)
  const can3D = useCan3D()
  const mobile = useIsMobile()
  const reduced = useReducedMotion()
  const [frameRef, frameloop] = useInViewFrameloop()

  useLayoutEffect(() => {
    if (reduced || !can3D) return
    const ctx = gsap.context(() => {
      const proxy = { p: 0 }
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 1.1 },
      })
      tl.to(proxy, { p: 1, duration: 1, onUpdate: () => (progress.current = proxy.p) }, 0)
        .to('.hc-1', { autoAlpha: 0, y: -60, duration: 0.12 }, 0.1)
        .fromTo('.hc-2', { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.1 }, 0.26)
        .to('.hc-2', { autoAlpha: 0, y: -60, duration: 0.1 }, 0.5)
        .fromTo('.hc-3', { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.1 }, 0.56)
        .to('.hc-3', { autoAlpha: 0, y: -60, duration: 0.08 }, 0.7)
        .fromTo('.hc-4', { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.1 }, 0.8)
        .fromTo('.hc-bar', { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0)
        .to('.hc-hint', { autoAlpha: 0, duration: 0.05 }, 0.04)
    }, root)
    return () => ctx.revert()
  }, [reduced, can3D])

  if (!can3D) return <StaticHero />

  return (
    <section ref={root} className={reduced ? 'relative h-screen' : 'relative h-[460vh]'} aria-label="Shipal — moving businesses beyond boundaries">
      <div ref={frameRef} className="sticky top-0 h-screen min-h-[600px] w-full overflow-hidden bg-[#0a2a57]">
        <Canvas
          className="!absolute inset-0"
          shadows="percentage"
          frameloop={frameloop}
          dpr={mobile ? [1, 1.4] : [1, 1.75]}
          camera={{ position: [4.5, 3.3, 14.5], fov: mobile ? 52 : 34, near: 0.1, far: 6000 }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
        >
          <Suspense fallback={null}>
            <HeroWorld progress={progress} mobile={mobile} />
          </Suspense>
        </Canvas>
        <Loader />

        {/* legibility veil behind the copy */}
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-full bg-gradient-to-r from-[#0b3a6e]/75 via-[#1565a8]/40 to-transparent sm:w-[68%]" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-[#0b3a6e]/35 via-[#0b3a6e]/10 to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0b3a6e]/35 to-transparent" />
        <div aria-hidden className="pointer-events-none absolute -left-40 top-1/3 h-[520px] w-[520px] rounded-full bg-sky/20 blur-[120px]" />

        {/* Chapter 1 */}
        <div className="hc-1 absolute inset-0 flex items-start pb-6 pt-[6.5rem] sm:items-center sm:pt-32 lg:pt-[7.5rem]">
          {/* text hugs the left edge on every screen width so it never runs into the 3D ship */}
          <div className="w-full px-5 sm:px-10 lg:px-[5vw]">
            <div className="max-w-[640px] xl:max-w-[700px]">
              {/* navy → sky pill, same colours as the navbar */}
              <h1 className="inline-flex items-center gap-2.5 rounded-full bg-white/90 py-1.5 pl-2 pr-5 font-display text-[clamp(13px,min(1.3vw,2.7vh),17px)] font-bold leading-tight text-navy shadow-[0_12px_28px_-16px_rgba(8,26,61,.5)] ring-1 ring-white backdrop-blur-md">
                <span aria-hidden className="grid size-6 shrink-0 place-items-center rounded-full bg-gradient-to-r from-sky-600 to-sky"><span className="size-2 rounded-full bg-white" /></span>
                <span>Leading Freight Forwarding Company <span className="text-sky-600">in India</span></span>
              </h1>
              <MaskHeading
                as="p"
                immediate
                delay={0.5}
                className="mt-[clamp(0.6rem,2vh,1.25rem)] text-[clamp(1.85rem,9vw,2.6rem)] sm:text-[clamp(2.2rem,min(4.1vw,8.4vh),4.4rem)] font-bold leading-[1.06] tracking-[-0.02em] text-white drop-shadow-[0_4px_30px_rgba(0,0,0,.35)]"
                lines={['Your container cargo', <span key="b">is <span className="bg-gradient-to-r from-sky to-[#7fe0ff] bg-clip-text text-transparent">in our hands.</span></span>]}
              />
              <p className="mt-[clamp(0.6rem,2vh,1.25rem)] max-w-[500px] border-l-[3px] border-sky pl-4 text-[17px] sm:text-[clamp(17px,2.8vh,20px)] font-medium leading-relaxed text-white/90 [text-shadow:0_1px_10px_rgba(6,26,61,.6)]">
                {COMPANY.heroText}
              </p>
              <div className="mt-[clamp(1rem,3vh,2rem)] flex flex-wrap gap-3">
                <Button to="/quote" variant="sky">Get a quote</Button>
                <Button to="/services" variant="outlineLight" className="backdrop-blur-md">Explore our services</Button>
              </div>
              {/* highlights in a navy bar that mirrors the navbar */}
              <ul className="mt-[clamp(1rem,3.2vh,2.25rem)] hidden w-fit items-center divide-x divide-navy/15 rounded-full bg-white/90 py-[clamp(0.55rem,1.6vh,0.9rem)] text-[clamp(14px,2.6vh,17px)] font-semibold text-navy shadow-[0_16px_34px_-18px_rgba(8,26,61,.55)] ring-1 ring-white backdrop-blur-md sm:flex">
                {['Sea & air freight', 'FCL · LCL · Reefer', 'Mumbai HQ · Since 2021'].map((t) => (
                  <li key={t} className="flex items-center gap-2.5 whitespace-nowrap px-4 xl:px-6"><span className="size-2 rounded-full bg-sky shadow-[0_0_10px_2px_rgba(8,168,228,.8)]" />{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Chapter 2 */}
        <div className="hc-2 invisible absolute inset-x-0 top-28 sm:top-32">
          <div className="container-x">
            <p className="max-w-3xl font-display text-[clamp(2rem,min(5vw,8vh),4.8rem)] font-semibold leading-[0.98] tracking-[-0.01em] text-white">
              Ocean freight, LCL and FCL. <span>On routes optimised for efficiency and cost.</span>
            </p>
          </div>
        </div>

        {/* Chapter 3 */}
        <div className="hc-3 invisible absolute inset-x-0 bottom-12">
          <div className="container-x flex justify-end">
            <p className="max-w-xl rounded-md bg-[#061a3d]/70 p-7 font-display text-[clamp(1.5rem,min(3vw,5vh),2.6rem)] font-semibold leading-[1.05] tracking-[-0.01em] text-white ring-1 ring-white/15 backdrop-blur-xl">
              Port to port. Door to door. <span className="text-sky">Factory and dock pickups under EXW, FOB and CIF.</span>
            </p>
          </div>
        </div>

        {/* Chapter 4 */}
        <div className="hc-4 invisible absolute inset-x-0 top-28 sm:top-36">
          <div className="container-x">
            <p className="max-w-[14ch] font-display text-[clamp(2.2rem,min(6vw,9vh),6rem)] font-semibold leading-[0.95] tracking-[-0.01em] text-white">
              Enabling cargo <span className="text-sky">worldwide.</span>
            </p>
          </div>
        </div>

        {/* scroll progress line + hint (no bar) */}
        <div className="hc-bar absolute bottom-0 left-0 h-[2px] w-full origin-left bg-sky" />
        <span className="hc-hint pointer-events-none absolute bottom-5 right-6 flex items-center gap-2 text-[14px] font-medium text-white drop-shadow sm:right-10">
        </span>
      </div>
    </section>
  )
}

function StaticHero() {
  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden bg-navy-900">
      <Img image={IMG.heroShip} priority className="absolute inset-0" imgClassName="opacity-80" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#061a3d] via-[#061a3d]/70 to-transparent" />
      <div className="container-x relative flex h-full flex-col justify-center">
        <h1 className="flex items-center gap-3 font-display text-[clamp(18px,2.2vw,28px)] font-bold text-white"><span aria-hidden className="hidden h-[3px] w-12 rounded-full bg-sky sm:block" />Leading Freight Forwarding Company <span className="text-[#5fd0ff]">in India</span></h1>
        <MaskHeading as="p" immediate className="mt-4 max-w-[760px] text-[clamp(2rem,4.8vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.015em] text-white" lines={['Your container cargo', <span key="b">is <span className="text-sky">in our hands.</span></span>]} />
        <p className="mt-7 max-w-md text-lg text-white/80">{COMPANY.heroText}</p>
        <div className="mt-8 flex flex-wrap gap-3"><Button to="/quote" variant="sky">Get a quote</Button><Button to="/services" variant="outlineLight">Explore our services</Button></div>
      </div>
    </section>
  )
}