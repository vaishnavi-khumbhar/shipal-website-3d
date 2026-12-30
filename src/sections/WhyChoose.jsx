import { BadgeIndianRupee, TrendingUp, Gauge } from 'lucide-react'
import { MaskHeading, Reveal, TiltCard, Img } from '../components/ui.jsx'
import { WHY, WHY_HEAD, ABOUT } from '../data/site.js'

const ICONS = { BadgeIndianRupee, TrendingUp, Gauge }

export default function WhyChoose() {
  return (
    <section className="relative bg-sky-50/70 py-24 sm:py-32">
      <div className="container-x">
        {/* heading on one line (desktop), text right below it */}
        <div>
          <Reveal><span className="eyebrow">{WHY_HEAD.h}</span></Reveal>
          <MaskHeading className="mt-5 text-[clamp(2.1rem,7vw,3rem)] font-bold leading-[1.05] tracking-[-0.02em] text-navy lg:whitespace-nowrap lg:text-[clamp(2.4rem,3.9vw,4rem)]" lines={['Logistics that scale with your business.']} />
          <Reveal delay={0.1} className="lead mt-5 lg:whitespace-nowrap lg:text-[clamp(17px,1.45vw,21px)]"><p>{WHY_HEAD.text}</p></Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {WHY.map((w, i) => {
            const Icon = ICONS[w.icon] || Gauge
            return (
              <Reveal key={w.t} delay={i * 0.08}>
                <TiltCard className="rounded-md">
                  <article className="group flex h-full flex-col overflow-hidden rounded-md border border-navy/8 bg-white transition-shadow duration-500 hover:shadow-[0_30px_60px_-25px_rgba(30,35,88,.35)]">
                    <div className="relative h-56 overflow-hidden">
                      <Img image={w.img} className="absolute inset-0" sizes="(min-width:768px) 33vw, 100vw" imgClassName="transition-transform duration-[1.4s] group-hover:scale-110" />
                      <span className="absolute left-5 top-5 grid h-12 w-12 place-items-center rounded-md bg-white text-sky-600 shadow-lg" style={{ transform: 'translateZ(30px)' }}><Icon size={22} /></span>
                    </div>
                    <div className="flex-1 p-7">
                      <h3 className="text-2xl font-semibold">{w.t}</h3>
                      <p className="mt-3 text-slate">{w.d}</p>
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="mt-5 grid gap-5 md:grid-cols-2">
          {ABOUT.promise.map((p) => (
            <div key={p.title} className="rounded-md bg-navy p-8 text-white">
              <h3 className="text-2xl font-semibold text-white">{p.title}</h3>
              <p className="mt-2 text-white/75">{p.text}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}