import { lazy, Suspense, useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useCan3D, useReducedMotion } from '../hooks/useMedia.js'
import { Img } from '../components/ui.jsx'
import { IMG } from '../data/site.js'

const HangingContainer = lazy(() => import('../three/HangingContainer.jsx'))

// Pinned typographic scene: MOVE / ARRIVE slide past a container swinging on a crane.
export default function MoveArrive() {
  const root = useRef(null)
  const progress = useRef(0.5)
  const can3D = useCan3D()
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.8,
          onUpdate: (s) => (progress.current = s.progress),
        },
      })
      tl.fromTo('.ma-move', { xPercent: -30 }, { xPercent: 18, ease: 'none' }, 0)
        .fromTo('.ma-arrive', { xPercent: 30 }, { xPercent: -18, ease: 'none' }, 0)
        .fromTo('.ma-cap', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.25 }, 0.45)
    }, root)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section ref={root} className={reduced ? 'relative' : 'relative h-[170vh] sm:h-[230vh]'} aria-label="Move and arrive">
      <div className={`${reduced ? '' : 'sticky top-0'} flex h-[78svh] flex-col justify-center overflow-hidden bg-mist sm:h-screen sm:min-h-[560px] sm:justify-start`}>
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#ffffff_0%,#eef3f8_60%,#e3edf6_100%)]" />
        {/* Stage: the type and the 3D crane share this box only, so nothing can run into the caption below */}
        <div className="relative mt-14 flex h-[44svh] flex-col justify-center sm:mt-24 sm:h-auto sm:min-h-0 sm:flex-1">
          <div className="relative select-none font-display font-bold uppercase leading-[0.82] tracking-[-0.01em]" aria-hidden>
            <p className="ma-move whitespace-nowrap font-display text-[min(18vw,22vh)] sm:text-[min(23vw,28vh)] lg:text-[min(19vw,28vh)]"><span className="bg-gradient-to-r from-navy via-[#2b3a8f] to-sky bg-clip-text text-transparent">Move</span></p>
            <p className="ma-arrive whitespace-nowrap text-right font-display text-[min(18vw,22vh)] sm:text-[min(23vw,28vh)] lg:text-[min(19vw,28vh)]"><span className="bg-gradient-to-r from-sky via-[#2b3a8f] to-navy bg-clip-text text-transparent">Arrive</span></p>
          </div>
          <div className="absolute inset-0 z-10">
            {can3D ? (
              <Suspense fallback={null}><HangingContainer progress={progress} /></Suspense>
            ) : (
              <div className="grid h-full place-items-center">
                <Img image={IMG.craneSunset} className="aspect-[4/3] h-[80%] rounded-md shadow-2xl" />
              </div>
            )}
          </div>
        </div>
        <div className="ma-cap container-x relative z-20 flex shrink-0 flex-col justify-between gap-2 pb-4 pt-6 sm:flex-row sm:items-end sm:pb-5">
          <h2 className="max-w-xl font-display text-[clamp(1.25rem,3.6vh,1.9rem)] font-semibold leading-tight text-navy">
            Enabling cargo worldwide. <span>Precision logistics from pickup to final delivery.</span>
          </h2>
          <p className="shrink-0 pr-16 text-sm text-slate">Ocean · Air · Customs · Warehousing</p>
        </div>
      </div>
    </section>
  )
}