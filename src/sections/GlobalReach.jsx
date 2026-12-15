import { lazy, Suspense } from 'react'
import { Hand } from 'lucide-react'
import { MaskHeading, Reveal, Img } from '../components/ui.jsx'
import { OFFICES, IMG } from '../data/site.js'
import { useCan3D } from '../hooks/useMedia.js'

const Globe = lazy(() => import('../three/Globe.jsx'))

export default function GlobalReach() {
  const can3D = useCan3D()
  return (
    <section className="relative overflow-hidden bg-navy-900 py-24 text-white sm:py-32 grain">
      <div className="container-x relative grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal><span className="eyebrow !text-sky">Global logistics</span></Reveal>
          <MaskHeading className="display-lg mt-5 text-white" lines={['Enabling cargo', <span key="m" className="text-white/40">worldwide.</span>]} />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-lg text-white/65">
              From our corporate office in Mumbai and branches in Delhi-NCR, Chennai and Bangkok, we move goods to and from India across sea, air and road.
            </p>
          </Reveal>
          <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {OFFICES.map((o, i) => (
              <Reveal as="li" key={o.key} delay={0.1 + i * 0.07} className="flex items-center justify-between py-4">
                <span className="flex items-center gap-3">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-sky" style={{ animation: `pulse-ring 2s ease-out ${i * 0.3}s infinite` }} />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-sky" />
                  </span>
                  <span className="font-display text-xl font-medium">{o.city}</span>
                </span>
                <span className="text-sm text-white/50">{o.label} · {o.country}</span>
              </Reveal>
            ))}
          </ul>
        </div>
        <div className="relative lg:col-span-7">
          <div className="relative mx-auto aspect-square w-full max-w-[min(520px,68vh)]">
            {can3D ? (
              <Suspense fallback={null}><Globe /></Suspense>
            ) : (
              <Img image={IMG.portNight} className="h-full rounded-full" />
            )}
          </div>
          {can3D && (
            <p className="mt-2 flex items-center justify-center gap-2 text-xs text-white/45">
              <Hand size={14} /> Drag to rotate · Arcs show illustrative trade lanes from Mumbai
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
