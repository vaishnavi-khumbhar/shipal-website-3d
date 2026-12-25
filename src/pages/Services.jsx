import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Seo, PageHero, Reveal, Img, TiltCard, CtaBand, Button } from '../components/ui.jsx'
import { SERVICES, REEFER, IMG } from '../data/site.js'
import { GuideSection } from '../sections/GuideFaq.jsx'

const HERO_IMG = { k: 'portAerial', px: 13025947, alt: 'Shipping port with stacked containers and cranes under a blue sky' }

export default function Services() {
  return (
    <>
      <Seo
        title="Logistics Services | Ocean, Air, Road, Customs & Warehousing – Shipal"
        description="Explore Shipal's logistics services: ocean freight (LCL/FCL), air freight, road transportation, custom clearance, warehousing and reefer solutions from India."
        path="/services"
      />
      <PageHero
        eyebrow="Services"
        title="Every mode."
        muted="One partner."
        intro="Shipal Line India coordinates and ships goods from one place to another on behalf of shippers. Choose a single service or combine them into one end-to-end movement."
        image={HERO_IMG}
        chips={['Ocean', 'Air', 'Road', 'Customs', 'Warehousing']}
      >
        <Button to="/quote">Get a quote</Button>
      </PageHero>

      <section className="relative">
        <div className="container-x space-y-6 py-16 sm:space-y-10 sm:py-24">
        {SERVICES.map((s, i) => (
          <Reveal key={s.slug}>
            <Link to={`/services/${s.slug}`} className="group block">
              <TiltCard max={6} className="rounded-2xl">
                <article className={`grid overflow-hidden rounded-2xl border border-navy/8 bg-white transition-shadow duration-500 hover:shadow-[0_40px_80px_-40px_rgba(30,35,88,.45)] md:grid-cols-2 ${i % 2 ? 'md:[&>*:first-child]:order-2' : ''}`}>
                  <div className="relative min-h-[280px] overflow-hidden md:min-h-[420px]">
                    <Img image={s.img} className="absolute inset-0" sizes="(min-width:768px) 50vw, 100vw" imgClassName="transition-transform duration-[1.4s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061a3d]/60 via-transparent to-transparent" />
                  </div>
                  <div className="flex flex-col justify-between gap-10 p-8 sm:p-12">
                    <div className="flex items-start justify-between">
                      <span className="grid h-14 w-14 place-items-center rounded-md bg-sky-50 text-sky-600 transition-colors duration-500 group-hover:bg-sky group-hover:text-white"><s.icon size={26} /></span>
                      <span className="grid h-12 w-12 place-items-center rounded-full bg-navy text-white transition-colors duration-500 group-hover:bg-sky"><ArrowUpRight size={20} /></span>
                    </div>
                    <div>
                      <h2 className="display-md">{s.title}</h2>
                      <p className="mt-4 max-w-md text-lg text-slate">{s.short}</p>
                      <ul className="mt-6 flex flex-wrap gap-2">
                        {s.groups[0].items.slice(0, 3).map(([t]) => (
                          <li key={t} className="rounded-full bg-mist px-3 py-1.5 text-sm text-navy">{t.split(' — ')[0]}</li>
                        ))}
                      </ul>
                      <span className="mt-8 inline-flex items-center gap-2 font-medium text-sky-600">Learn more <span className="h-px w-8 bg-sky transition-all duration-500 group-hover:w-16" /></span>
                    </div>
                  </div>
                </article>
              </TiltCard>
            </Link>
          </Reveal>
        ))}

        <Reveal>
          <div className="grid overflow-hidden rounded-md bg-navy-900 text-white md:grid-cols-2">
            <div className="flex flex-col justify-center p-8 sm:p-12">
              <span className="grid h-14 w-14 place-items-center rounded-md bg-white/10 text-sky"><REEFER.icon size={26} /></span>
              <h2 className="display-md mt-8 text-white">{REEFER.title}</h2>
              <p className="mt-4 max-w-md text-lg text-white/70">{REEFER.short}</p>
              <div className="mt-8"><Button to="/quote?mode=reefer" variant="sky">Request reefer rates</Button></div>
            </div>
            <Img image={REEFER.img} className="min-h-[300px]" sizes="(min-width:768px) 50vw, 100vw" />
          </div>
        </Reveal>
        </div>
      </section>

      <GuideSection />
      <CtaBand image={IMG.craneSunset} />
    </>
  )
}