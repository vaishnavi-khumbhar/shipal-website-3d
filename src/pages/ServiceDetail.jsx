import { lazy, Suspense } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Check, ArrowUpRight } from 'lucide-react'
import { Seo, PageHero, Reveal, MaskHeading, Img, TiltCard, Button, CtaBand, Video, breadcrumbLd } from '../components/ui.jsx'
import { SERVICES } from '../data/site.js'
import NotFound from './NotFound.jsx'
import { useCan3D } from '../hooks/useMedia.js'

const ServiceStage = lazy(() => import('../three/ServiceStage.jsx'))

export default function ServiceDetail() {
  const { slug } = useParams()
  const s = SERVICES.find((x) => x.slug === slug)
  const can3D = useCan3D()
  if (!s) return <NotFound />
  const others = SERVICES.filter((x) => x.slug !== slug)
  const name = s.title.toLowerCase()
  const a = /^[aeiou]/.test(name) ? 'an' : 'a'

  return (
    <>
      <Seo title={s.seoTitle} description={s.seoDesc} path={`/services/${s.slug}`} />
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: s.title,
          description: s.short,
          provider: { '@type': 'Organization', name: 'Shipal Line India Private Limited', url: 'https://www.shipal.in/' },
          areaServed: 'Worldwide',
        })}
      </script>
      <PageHero eyebrow={<Link to="/services" className="hover:underline">Services</Link>} title={s.title} intro={s.intro} image={s.img}>
        <Button to={`/quote?mode=${s.slug}`}>Get {a} {name} quote</Button>
      </PageHero>

      {can3D && (
        <section className="container-x pt-16 sm:pt-24">
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl border border-navy/10 bg-[linear-gradient(180deg,#f4f8fb_0%,#e3ecf4_100%)] shadow-[0_30px_70px_-40px_rgba(8,26,61,.45)]">
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 opacity-60 [background-image:linear-gradient(to_right,rgba(60,65,131,.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(60,65,131,.07)_1px,transparent_1px)] [background-size:36px_36px] [mask-image:linear-gradient(to_top,black,transparent)]" />
            <div className="pointer-events-none relative z-10 px-5 pt-5 sm:absolute sm:left-0 sm:top-0">
              <p className="font-display text-xl font-semibold text-navy sm:text-2xl">{s.title}</p>
              <p className="text-sm text-slate">Drag to rotate</p>
            </div>
            <div className="relative h-[260px] sm:h-[360px]">
              <Suspense fallback={null}><ServiceStage slug={s.slug} /></Suspense>
            </div>
          </div>
        </section>
      )}

      {/* service film */}
      <section className="container-x pt-16 sm:pt-24">
        <Reveal className="relative overflow-hidden rounded-md">
          <Video k={s.video} className="aspect-[16/9] sm:aspect-[21/9]" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-900/70 via-transparent to-transparent" />
          <p className="absolute bottom-6 left-6 max-w-xl font-display text-[clamp(1.4rem,2.6vw,2.4rem)] font-semibold leading-tight text-white sm:bottom-10 sm:left-10">{s.short}</p>
        </Reveal>
      </section>

      {(s.why || s.closing) && (
        <section className="container-x pt-16">
          <Reveal className="grid gap-6 rounded-md bg-navy p-8 text-white sm:p-12 lg:grid-cols-2">
            {s.why && <p className="text-lg text-white/85">{s.why}</p>}
            {s.closing && <p className="text-lg text-sky lg:text-right">{s.closing}</p>}
          </Reveal>
        </section>
      )}

      {s.groups.map((g, gi) => (
        <section key={g.h} className={`py-20 sm:py-28 ${gi % 2 ? 'bg-sky-50/70' : ''}`}>
          <div className="container-x grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <Reveal><span className="eyebrow">{s.title}</span></Reveal>
                <MaskHeading className="display-md mt-5" lines={[g.h]} />
                {g.text && <Reveal delay={0.1}><p className="lead mt-4">{g.text}</p></Reveal>}
                {gi === 0 && s.img2 && (
                  <Reveal delay={0.15} className="mt-8 hidden lg:block">
                    <Img image={s.img2} className="aspect-[4/3] rounded-xl" sizes="30vw" />
                  </Reveal>
                )}
              </div>
            </div>
            <div className="grid content-start items-start gap-4 sm:grid-cols-2 lg:col-span-8">
              {g.items.map(([t, d], i) => (
                <Reveal key={t} delay={(i % 2) * 0.08}>
                  <TiltCard max={5} className="rounded-md">
                    <div className="group h-full rounded-md border border-navy/8 bg-white p-7 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(30,35,88,.4)]">
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-sky-50 text-sky-600 transition group-hover:bg-sky group-hover:text-white"><Check size={18} /></span>
                      <h3 className="mt-5 text-xl font-semibold">{t}</h3>
                      <p className="mt-2 text-slate">{d}</p>
                    </div>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="container-x py-20">
        <div className="flex items-end justify-between gap-6">
          <MaskHeading className="display-md" lines={['Other services']} />
          <Link to="/services" className="hidden text-sm font-medium text-sky-600 sm:block">View all →</Link>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((o, i) => (
            <Reveal key={o.slug} delay={i * 0.06}>
              <Link to={`/services/${o.slug}`} className="group relative block h-72 overflow-hidden rounded-md bg-navy-900">
                <Img image={o.img} className="absolute inset-0" sizes="25vw" imgClassName="opacity-70 transition duration-700 group-hover:scale-110 group-hover:opacity-90" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                  <p className="font-display text-2xl font-semibold text-white">{o.title}</p>
                  <ArrowUpRight className="text-sky transition group-hover:rotate-45" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand image={s.img2} title={`Planning ${a} ${name} shipment?`} muted="Share the details — we’ll come back with a quote." />
    </>
  )
}