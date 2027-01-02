import { Counter, Reveal } from '../components/ui.jsx'
import { STATS } from '../data/site.js'

// Figures as stated on shipal.in (About and Services pages).
export default function Stats() {
  return (
    <section className="container-x pb-0 sm:pb-8">
      <div className="grid grid-cols-2 border-y border-navy/10 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal key={s.l} delay={i * 0.08} className={`px-2 py-10 sm:px-6 sm:py-14 ${i % 2 ? 'border-l' : ''} ${i > 1 ? 'border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''} border-navy/10`}>
            <p className="font-display text-6xl font-bold tracking-[-0.01em] text-navy sm:text-7xl lg:text-8xl">
              <Counter to={s.n} suffix={s.suffix} />
            </p>
            <p className="mt-3 max-w-[16rem] text-sm text-slate sm:text-base">{s.l}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}