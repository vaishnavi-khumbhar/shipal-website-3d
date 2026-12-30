import { Suspense, lazy, useLayoutEffect, useRef, useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { useProgress } from '@react-three/drei'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Button, MaskHeading, Img } from '../components/ui.jsx'
import { Building2, Globe2, Ship, CalendarCheck } from 'lucide-react'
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
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-full bg-gradient-to-r from-white/85 via-white/55 to-transparent sm:w-[62%]" />
        <div aria-hidden className="pointer-events-none absolute left-[-10%] top-[18%] h-[60%] w-[55%] rounded-full bg-white/50 blur-[90px]" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-white/40 via-white/10 to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0b3a6e]/35 to-transparent" />
        <div aria-hidden className="pointer-events-none absolute -left-40 top-1/3 h-[520px] w-[520px] rounded-full bg-sky/20 blur-[120px]" />

        {/* Chapter 1 */}
        <div className="hc-1 absolute inset-0 flex items-start pb-6 pt-[6.5rem] sm:items-center sm:pb-[clamp(6rem,15vh,9rem)] sm:pt-32 lg:pt-[7.5rem]">
          {/* text hugs the left edge on every screen width so it never runs into the 3D ship */}
          <div className="w-full px-5 sm:px-10 lg:px-[5vw]">
            <div className="max-w-[640px] xl:max-w-[800px]">
              {/* navy → sky pill, same colours as the navbar */}
              <h1 className="inline-flex items-center gap-2.5 rounded-full bg-white/90 py-1.5 pl-2 pr-5 font-display text-[clamp(13px,min(1.3vw,2.7vh),17px)] font-bold leading-tight text-navy shadow-[0_12px_28px_-16px_rgba(8,26,61,.5)] ring-1 ring-white backdrop-blur-md">
                <span aria-hidden className="grid size-6 shrink-0 place-items-center rounded-full bg-gradient-to-r from-sky-600 to-sky"><span className="size-2 rounded-full bg-white" /></span>
                <span>Leading Freight Forwarding Company <span className="text-sky-600">in India</span></span>
              </h1>
              <MaskHeading
                as="p"
                immediate
                delay={0.5}
                className="mt-[clamp(0.6rem,2vh,1.25rem)] font-display text-[clamp(1.75rem,min(9.4vw,5.6vh),2.8rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-navy [text-shadow:0_2px_0_rgba(255,255,255,.6),0_10px_40px_rgba(255,255,255,.7)] sm:text-[clamp(2.4rem,min(4.25vw,8.8vh),4.6rem)]"
                lines={[
                  'Your container cargo',
                  <span key="b">
                    is{' '}
                    {/* gradient + slow shimmer */}
                    <span className="relative inline-block">
                      <span className="hero-shine bg-[linear-gradient(100deg,#1e2358_0%,#0b7fb8_30%,#08a8e4_45%,#7fd6f7_50%,#08a8e4_55%,#0b7fb8_70%,#1e2358_100%)] bg-[length:250%_100%] bg-clip-text text-transparent [text-shadow:none] [animation:hero-shine_6s_ease-in-out_2s_infinite]">in our hands.</span>
                    </span>
                  </span>,
                ]}
              />
              <p className="mt-[clamp(0.6rem,2vh,1.25rem)] max-w-[500px] border-l-[3px] border-sky pl-4 text-[clamp(14.5px,2.3vh,17px)] sm:text-[clamp(17px,2.8vh,20px)] font-medium leading-relaxed text-navy/85 [text-shadow:0_1px_12px_rgba(255,255,255,.8)]">
                {COMPANY.heroText}
              </p>
              {/* both buttons stay on one line on phones */}
              <div className="mt-[clamp(1rem,3vh,2rem)] flex flex-nowrap gap-2 sm:flex-wrap sm:gap-3">
                <Button to="/quote" variant="sky" className="max-sm:gap-2 max-sm:py-2 max-sm:pl-4 max-sm:pr-2 max-sm:text-[14px]">Get a quote</Button>
                <Button to="/services" variant="outline" className="bg-white/80 backdrop-blur-md max-sm:gap-2 max-sm:py-2 max-sm:pl-4 max-sm:pr-2 max-sm:text-[14px]">Explore our services</Button>
              </div>
              {/* phones: facts sit right under the buttons, so they can never overlap them */}
              <HeroStats inline />
            </div>
          </div>
          <HeroStats />
        </div>

        {/* Chapter 2 */}
        <div className="hc-2 invisible absolute inset-x-0 top-28 sm:top-32">
          <div className="container-x">
            <p className="max-w-3xl font-display text-[clamp(2rem,min(5vw,8vh),4.8rem)] font-extrabold leading-[0.98] tracking-[-0.02em] text-navy [text-shadow:0_2px_0_rgba(255,255,255,.6),0_10px_40px_rgba(255,255,255,.75)]">
              Ocean freight, LCL and FCL. <span className="text-sky-600">On routes optimised for efficiency and cost.</span>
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
            <p className="max-w-[14ch] font-display text-[clamp(2.2rem,min(6vw,9vh),6rem)] font-extrabold leading-[0.95] tracking-[-0.02em] text-navy [text-shadow:0_2px_0_rgba(255,255,255,.6),0_10px_40px_rgba(255,255,255,.75)]">
              Enabling cargo <span className="text-sky-600">worldwide.</span>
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

/* Bottom of the hero: a glass strip of key facts that rises in after the headline,
   numbers count up, plus a small "scroll" cue on the right. Desktop / tablet only. */
const HERO_STATS = [
  { icon: Building2, value: 4, suffix: '', label: 'Offices', sub: 'Mumbai · Delhi-NCR · Chennai · Bangkok' },
  { icon: Globe2, value: 5, suffix: '+', label: 'Global markets', sub: 'Asia · Europe · USA' },
  { icon: Ship, text: 'Sea & Air', label: 'Freight modes', sub: 'Door to door, port to port' },
  { icon: CalendarCheck, value: 2021, suffix: '', label: 'Founded', sub: 'Trusted by exporters & importers', noCount: true },
]

function CountUp({ to, suffix = '', delay = 0, run = true }) {
  const [n, setN] = useState(run ? 0 : to)
  useEffect(() => {
    if (!run) return
    let raf, start
    const t0 = setTimeout(() => {
      const step = (ts) => {
        start ??= ts
        const p = Math.min((ts - start) / 1200, 1)
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
        if (p < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    }, delay)
    return () => { clearTimeout(t0); cancelAnimationFrame(raf) }
  }, [to, delay, run])
  return <>{n}{suffix}</>
}

function HeroStats({ inline = false }) {
  const reduced = useReducedMotion()
  return (
    <div className={inline ? 'pointer-events-auto mt-[clamp(0.75rem,2.2vh,1.25rem)] pr-[60px] sm:hidden' : 'pointer-events-auto absolute inset-x-0 bottom-[clamp(0.9rem,3.5vh,2.5rem)] hidden sm:block sm:px-10 lg:px-[5vw]'}>
      {/* inline = phones (right side kept clear for the WhatsApp / chat buttons); otherwise pinned to the hero bottom */}
      <div className="relative lg:max-w-[980px]">
        {/* shipping route behind the cards: dashed line with a glowing "ship" dot sailing along it */}
        <div aria-hidden className="absolute inset-x-6 top-1/2 hidden h-[2px] -translate-y-1/2 bg-[repeating-linear-gradient(90deg,rgba(30,35,88,.35)_0_8px,transparent_8px_16px)] lg:block">
          <span className="absolute top-1/2 size-3 -translate-y-1/2 rounded-full bg-sky shadow-[0_0_0_6px_rgba(8,168,228,.2),0_0_18px_4px_rgba(8,168,228,.7)] [animation:hero-route_7s_ease-in-out_2.2s_infinite]" />
        </div>
        <ul className="relative grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4 lg:gap-5">
          {HERO_STATS.map((s, i) => (
            <li
              key={s.label}
              title={s.sub}
              className="group relative opacity-0 [animation:hero-stat-in_.9s_cubic-bezier(.22,1,.36,1)_forwards]"
              style={{ animationDelay: `${1.4 + i * 0.15}s` }}
            >
              {/* turning gradient border */}
              <div className="relative overflow-hidden rounded-[20px] p-[1.5px] shadow-[0_24px_50px_-24px_rgba(8,26,61,.55)] transition duration-500 group-hover:-translate-y-1.5 group-hover:shadow-[0_30px_60px_-24px_rgba(8,120,200,.6)]">
                <span aria-hidden className="absolute left-1/2 top-1/2 aspect-square w-[180%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,transparent_0deg,#08a8e4_60deg,#1e2358_120deg,transparent_180deg,transparent_360deg)] [animation:hero-spin_5s_linear_infinite]" style={{ animationDelay: `${-i * 1.2}s` }} />
                <div className="relative flex items-center gap-2.5 rounded-[18.5px] bg-white/90 px-3.5 py-2.5 backdrop-blur-xl sm:gap-3 sm:px-4 sm:py-[clamp(0.7rem,1.8vh,1rem)]">
                  <span className="relative hidden size-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br sm:grid sm:size-11 sm:rounded-2xl from-navy to-sky-600 text-white transition duration-500 group-hover:rotate-6 group-hover:scale-110">
                    <span aria-hidden className="absolute inset-0 rounded-2xl ring-2 ring-sky/40 [animation:hero-pulse_2.4s_ease-out_infinite]" style={{ animationDelay: `${i * 0.6}s` }} />
                    <s.icon className="size-[17px] sm:size-5" />
                  </span>
                  <span className="min-w-0 leading-tight">
                    <span className="block whitespace-nowrap font-display text-[17px] font-extrabold text-navy sm:text-[clamp(1.2rem,2.5vh,1.55rem)]">
                      {s.text ?? (s.noCount ? s.value : <CountUp to={s.value} suffix={s.suffix} delay={1500 + i * 150} run={!reduced} />)}
                    </span>
                    <span className="mt-0.5 block whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.1em] text-sky-600 sm:text-[12px] sm:tracking-[0.14em]">{s.label}</span>
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}