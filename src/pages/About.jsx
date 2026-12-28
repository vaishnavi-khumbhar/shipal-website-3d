import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Award, Cpu, ShieldCheck, Handshake, Mountain, Globe2, Leaf, Eye, Ship, Plane, MapPin, Quote, ArrowUpRight, CalendarDays } from 'lucide-react'
import { SocialIcon } from '../components/Social.jsx'
import { Seo, PageHero, Reveal, MaskHeading, Img, TiltCard, Button, CtaBand, Video, breadcrumbLd } from '../components/ui.jsx'
import { IMG, VALUES, OFFICES, ABOUT, STORY, DIRECTOR } from '../data/site.js'

const V_ICONS = { Award, Cpu, ShieldCheck, Handshake, Mountain }
const HL_ICONS = [Globe2, Cpu, Leaf]

// Banner photo from Pexels (free licence). To swap it, put the number from the
// end of any pexels.com photo link here.
const BANNER = { id: 34926604, alt: 'Container ships and gantry cranes at a busy port' }
// "Worldwide Service" card: container ship sailing at sunset (Pexels; local photo if it can't load).
const WORLDWIDE_IMG = { ...IMG.shipNight, px: 262353, alt: 'Container ship sailing across the sea at sunset' }
const pexels = (id, w) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}`

function AboutBanner() {
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)
  return (
    <section className="container-x mt-12 sm:mt-16">
      <Reveal>
        <div className="group relative h-[260px] overflow-hidden rounded-2xl shadow-[0_40px_80px_-40px_rgba(8,26,61,.55)] ring-1 ring-navy/10 sm:h-[340px] lg:h-[420px]">
          {failed ? (
            <Img image={IMG.oceanAerial} priority className="absolute inset-0" />
          ) : (
            <img
              src={pexels(BANNER.id, 1920)}
              srcSet={`${pexels(BANNER.id, 960)} 960w, ${pexels(BANNER.id, 1920)} 1920w, ${pexels(BANNER.id, 2600)} 2600w`}
              sizes="(min-width: 1320px) 1220px, 100vw"
              alt={BANNER.alt}
              fetchpriority="high"
              decoding="async"
              onLoad={() => setLoaded(true)}
              onError={() => setFailed(true)}
              className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[1600ms] ease-out group-hover:scale-[1.04] ${loaded ? 'opacity-100' : 'opacity-0'}`}
            />
          )}
          <div className="img-fallback absolute inset-0 -z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061a3d]/85 via-[#061a3d]/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061a3d]/50 to-transparent" />

          {/* modes */}
          <div className="absolute right-4 top-4 flex gap-2 sm:right-6 sm:top-6">
            {[[Ship, 'Sea'], [Plane, 'Air']].map(([I, l]) => (
              <span key={l} className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium text-white ring-1 ring-white/25 backdrop-blur-md sm:text-sm">
                <I size={14} className="text-sky" /> {l}
              </span>
            ))}
          </div>

          {/* caption */}
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-8">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-sky sm:text-sm">Shipal Line India Pvt Ltd</p>
              <p className="mt-1.5 max-w-xl font-display text-[clamp(1.35rem,2.6vw,2.4rem)] font-semibold leading-tight text-white">Moving cargo from India to the world.</p>
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs text-white ring-1 ring-white/25 backdrop-blur-md sm:text-sm">
              <MapPin size={14} className="text-sky" /> Mumbai · Delhi-NCR · Chennai · Bangkok
            </span>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

/* Meet our Director — photo card. Photo: public/images/director.jpeg; initials show if it is missing. */
function DirectorPhoto() {
  const [failed, setFailed] = useState(false)
  const initials = DIRECTOR.name.split(' ').map((w) => w[0]).join('')
  return (
    <div className="mx-auto w-full max-w-[330px]">
      <div className="overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-[0_30px_60px_-30px_rgba(8,26,61,.35)]">
        {/* name on top */}
        <div className="flex items-center justify-between gap-3 border-b border-navy/10 px-5 py-4">
          <div>
            <p className="font-display text-xl font-bold leading-tight text-navy">{DIRECTOR.name}</p>
            <p className="text-sm font-medium text-sky-600">{DIRECTOR.role}</p>
          </div>
          <span className="shrink-0 rounded-full bg-sky-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-sky-600">Since 2021</span>
        </div>
        {/* photo */}
        <div className="flex h-[240px] items-end justify-center bg-sky-50 sm:h-[260px]">
          {!failed ? (
            <img
              src={`${import.meta.env.BASE_URL}${DIRECTOR.photo}`}
              alt={`${DIRECTOR.name}, ${DIRECTOR.role}`}
              loading="lazy"
              onError={() => setFailed(true)}
              className="h-full w-full object-cover object-bottom"
            />
          ) : (
            <span className="mb-16 font-display text-[80px] font-bold leading-none text-navy/80">{initials}</span>
          )}
        </div>
      </div>
    </div>
  )
}

function DirectorSection() {
  return (
    <section className="relative overflow-hidden py-8 sm:py-12">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-3xl border border-sky/20 bg-gradient-to-br from-sky-50 via-white to-white p-6 shadow-[0_50px_100px_-60px_rgba(8,26,61,.5)] sm:p-10 lg:p-14">
          <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 h-[340px] w-[340px] rounded-full bg-sky/20 blur-[110px]" />
          <div className="relative grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5"><DirectorPhoto /></Reveal>
            <div className="lg:col-span-7">
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full bg-navy px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-sky">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sky" /> Meet our Director
                </span>
              </Reveal>
              <MaskHeading
                className="mt-5 text-[clamp(2rem,3.6vw,3.3rem)] font-semibold leading-[1.04] text-navy"
                lines={[DIRECTOR.name, <span key="h" className="bg-gradient-to-r from-sky-600 to-[#2f72c0] bg-clip-text text-[0.62em] leading-tight text-transparent">{DIRECTOR.heading}</span>]}
              />
              <div className="mt-6 space-y-4">
                {DIRECTOR.paragraphs.map((p, i) => (
                  <Reveal key={i} delay={0.05 + i * 0.06}><p className="text-[17px] leading-relaxed text-slate">{p}</p></Reveal>
                ))}
              </div>
              <Reveal delay={0.25}>
                <figure className="relative mt-7 rounded-2xl bg-navy p-6 text-white sm:p-7">
                  <Quote size={34} className="absolute -top-4 left-6 rounded-full bg-sky p-1.5 text-white" />
                  <p className="text-sm font-medium uppercase tracking-[0.16em] text-sky">His belief</p>
                  <blockquote className="mt-2 font-display text-[clamp(1.25rem,2.1vw,1.7rem)] font-semibold leading-snug">
                    Logistics should be accessible, dependable and available <span className="text-sky">Anytime, Anywhere.</span>
                  </blockquote>
                </figure>
              </Reveal>
              <Reveal delay={0.3} className="mt-7">
                <a
                  href={DIRECTOR.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#0a66c2] py-2 pl-2 pr-5 font-medium text-white shadow-lg shadow-[#0a66c2]/30 transition hover:-translate-y-0.5 hover:bg-[#004182]"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-[#0a66c2]"><SocialIcon id="linkedin" className="size-4" /></span>
                  Connect on LinkedIn
                  <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function About() {
  return (
    <>
      <Seo
        title="About Shipal | Freight Forwarding & Logistics Company in Mumbai"
        description="Shipal Line India Pvt Ltd is a leading freight forwarding company headquartered in Mumbai, India, founded in 2021 by Director Parag Gurav. Air freight and sea freight across Malaysia, Vietnam, the USA, Europe and Thailand."
        path="/about"
        jsonLd={breadcrumbLd([{ label: 'Home', to: '/' }, { label: 'About', to: '/about' }])}
      />
      <PageHero eyebrow="About us" title={ABOUT.heading.split(' with ')[0]} muted={`with ${ABOUT.heading.split(' with ')[1]}`} intro={ABOUT.intro}>
        <Button to="/contact" variant="ghost">Talk to our team</Button>
      </PageHero>
      <AboutBanner />

      {/* Highlights */}
      <section className="container-x pt-16">
        <div className="grid gap-4 sm:grid-cols-3">
          {ABOUT.highlights.map((h, i) => {
            const I = HL_ICONS[i] || Globe2
            return (
              <Reveal key={h} delay={i * 0.06} className="flex items-center gap-4 rounded-md border border-navy/10 bg-white p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-sky-50 text-sky-600"><I size={22} /></span>
                <span className="font-display text-xl font-semibold text-navy">{h}</span>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* Story */}
      <section className="container-x py-20 sm:py-28">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#061a3d] via-navy-900 to-[#0b3a78] p-5 text-white shadow-[0_50px_100px_-50px_rgba(8,26,61,.8)] sm:p-10 lg:p-14">
          <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-sky/25 blur-[120px]" />
          <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-20 h-[360px] w-[360px] rounded-full bg-[#3c4183]/60 blur-[120px]" />
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:22px_22px]" />

          <div className="relative grid gap-10 lg:grid-cols-12 lg:gap-14">
            {/* left: heading + photo */}
            <div className="lg:col-span-5">
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-sky ring-1 ring-white/15">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky shadow-[0_0_10px_2px_rgba(8,168,228,.8)]" /> Our story
                </span>
              </Reveal>
              <MaskHeading
                className="mt-6 text-[clamp(2rem,3.6vw,3.4rem)] font-semibold leading-[1.02] text-white"
                lines={['Moving businesses', <span key="s" className="bg-gradient-to-r from-sky to-[#7fe0ff] bg-clip-text text-transparent">beyond borders.</span>]}
              />
              <Reveal delay={0.1}>
                <p className="mt-6 border-l-2 border-sky pl-5 text-lg leading-relaxed text-white/85 sm:text-xl">{STORY.lead}</p>
              </Reveal>
              <Reveal delay={0.15} className="group relative mt-8 overflow-hidden rounded-2xl ring-1 ring-white/15">
                <Img image={IMG.customsClose} sizes="(min-width:1024px) 34vw, 100vw" className="aspect-[16/11]" imgClassName="transition-transform duration-[1.6s] ease-out group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061a3d]/80 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap gap-2 p-4 sm:p-5">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-medium text-white ring-1 ring-white/20 backdrop-blur-md sm:text-sm">
                    <MapPin size={14} className="text-sky" /> Headquartered in Mumbai, India
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-sky px-3.5 py-1.5 text-xs font-semibold text-white sm:text-sm">
                    <CalendarDays size={14} /> Since 2021
                  </span>
                </div>
              </Reveal>
            </div>

            {/* right: story timeline */}
            <div className="lg:col-span-7">
              <ol className="relative">
                <span aria-hidden className="absolute bottom-8 left-[19px] top-8 w-px bg-gradient-to-b from-sky via-white/20 to-transparent sm:left-[23px]" />
                {STORY.steps.map((step, i) => (
                  <Reveal as="li" key={step.title} delay={0.1 + i * 0.08} className="relative flex gap-3 pb-5 last:pb-0 sm:gap-6">
                    <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-sky to-[#2f72c0] font-display text-base font-semibold text-white shadow-[0_0_0_6px_rgba(8,168,228,.15)] sm:h-12 sm:w-12 sm:text-lg">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="flex-1 rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-white/[0.1] sm:p-6">
                      <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">{step.title}</h3>
                      <p className="mt-2 leading-relaxed text-white/75 sm:text-[17px]">{step.text}</p>
                      {step.markets && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {step.markets.map((m) => (
                            <span key={m} className="rounded-full bg-sky/15 px-3 py-1 text-sm font-medium text-[#7fe0ff] ring-1 ring-sky/30">{m}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  </Reveal>
                ))}
              </ol>
              <Reveal delay={0.3}>
                <p className="mt-6 rounded-2xl bg-gradient-to-r from-sky/20 to-transparent p-5 font-display text-lg font-medium leading-relaxed text-white ring-1 ring-sky/25 sm:p-6 sm:text-xl">
                  {STORY.close}
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <DirectorSection />

      {/* Who we are + film */}
      <section className="container-x grid gap-5 md:grid-cols-12">
        <Reveal className="md:col-span-7"><Video k="cranes" className="aspect-[4/3] rounded-md" /></Reveal>
        <Reveal delay={0.1} className="flex flex-col justify-between gap-6 rounded-md bg-navy p-8 text-white sm:p-10 md:col-span-5">
          <div>
            <p className="text-sm font-medium text-sky">Who we are</p>
            <div className="mt-4 space-y-4 text-white/80">{ABOUT.whoWeAre.map((p) => <p key={p}>{p}</p>)}</div>
          </div>
          <Link to="/services" className="text-sm font-medium text-sky hover:text-white">Explore services →</Link>
        </Reveal>
      </section>

      {/* Promise */}
      <section className="container-x pt-5">
        <div className="grid gap-5 md:grid-cols-2">
          {ABOUT.promise.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div className="relative h-full overflow-hidden rounded-md">
                <Img image={i ? IMG.warehouse : WORLDWIDE_IMG} className="absolute inset-0" sizes="50vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/40 to-transparent" />
                <div className="relative flex min-h-[300px] flex-col justify-end p-8">
                  <h3 className="text-3xl font-semibold text-white">{p.title}</h3>
                  <p className="mt-2 max-w-md text-white/80">{p.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="container-x pt-24 sm:pt-32">
        <div className="grid items-end gap-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <Reveal><span className="eyebrow">Our team</span></Reveal>
            <MaskHeading className="display-lg mt-5" lines={['The people behind', <span key="t" className="muted-tail">every shipment.</span>]} />
          </div>
          <Reveal className="md:col-span-5" delay={0.1}>
            <p className="text-lg text-slate">
              One team across operations, documentation, customs and customer service, working together to keep your cargo moving and you informed at every step.
            </p>
          </Reveal>
        </div>
        <Reveal className="mt-12" delay={0.15}>
          <figure className="group relative overflow-hidden rounded-md shadow-[0_40px_80px_-40px_rgba(8,26,61,.45)]">
            <div className="aspect-[4/3] overflow-hidden sm:aspect-[16/10] lg:aspect-[16/8]">
              <img
                src={`${import.meta.env.BASE_URL}images/shipal-team.jpeg`}
                alt="The Shipal Line India team at our office"
                loading="lazy"
                className="h-full w-full object-cover object-[50%_62%] transition-transform duration-[1.6s] ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-t from-navy-900/85 via-navy-900/10 to-transparent sm:block" />
            <figcaption className="relative flex flex-wrap items-end justify-between gap-4 bg-navy p-6 sm:absolute sm:inset-x-0 sm:bottom-0 sm:bg-transparent sm:p-10">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-sky">Shipal Line India Pvt Ltd</p>
                <p className="mt-2 font-display text-[clamp(1.6rem,3vw,2.8rem)] font-semibold leading-tight text-white">One team. Your cargo.</p>
              </div>
              <Button to="/careers" variant="outlineLight" className="backdrop-blur-sm">Join our team</Button>
            </figcaption>
          </figure>
        </Reveal>
      </section>

      {/* Values */}
      <section className="py-24 sm:py-32">
        <div className="container-x">
          <Reveal><span className="eyebrow">What we stand for</span></Reveal>
          <MaskHeading className="display-lg mt-5 max-w-4xl" lines={['What every shipment', <span key="m" className="muted-tail">can count on.</span>]} />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {VALUES.map((v, i) => {
              const Icon = V_ICONS[v.icon] || ShieldCheck
              const dark = i % 2 === 0
              return (
                <Reveal key={v.t} delay={i * 0.06}>
                  <TiltCard className="rounded-md">
                    <div className={`flex h-full min-h-[300px] flex-col justify-between rounded-md p-7 ${dark ? 'bg-navy text-white' : 'bg-sky-50'}`}>
                      <Icon size={30} className={dark ? 'text-sky' : 'text-sky-600'} />
                      <div>
                        <h3 className={`font-display text-2xl font-semibold ${dark ? 'text-white' : ''}`}>{v.t}</h3>
                        <p className={`mt-3 ${dark ? 'text-white/75' : 'text-slate'}`}>{v.d}</p>
                      </div>
                    </div>
                  </TiltCard>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="container-x">
        <Reveal className="flex flex-col gap-6 rounded-md border border-navy/10 bg-white p-8 sm:flex-row sm:items-center sm:p-12">
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-sky text-white"><Eye size={28} /></span>
          <div>
            <p className="text-sm font-medium text-sky-600">Our vision</p>
            <p className="mt-2 font-display text-[clamp(1.5rem,2.6vw,2.4rem)] font-semibold leading-tight text-navy">{ABOUT.vision}</p>
          </div>
        </Reveal>
      </section>

      {/* Presence */}
      <section className="mt-24 bg-mist py-24 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal><span className="eyebrow">Where we are</span></Reveal>
            <MaskHeading className="display-md mt-5" lines={['Four offices,', <span key="m" className="muted-tail">two countries.</span>]} />
            <Reveal delay={0.1}><p className="lead mt-6">Corporate office in Marol, Andheri East, Mumbai — with branches in Delhi-NCR and Chennai, and an overseas branch in Bangkok.</p></Reveal>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {OFFICES.map((o, i) => (
              <Reveal key={o.key} delay={i * 0.06} className="rounded-md bg-white p-6">
                <p className="text-sm font-medium text-sky-600">{o.label}</p>
                <p className="mt-1 font-display text-2xl font-semibold text-navy">{o.city}</p>
                <p className="mt-3 text-sm text-slate">{o.address}</p>
                {o.map && <a href={o.map} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-medium text-sky-600">Open in Google Maps →</a>}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand image={IMG.shipNight} title="Ready to ship with Shipal?" muted="Get a quote in minutes." />
    </>
  )
}