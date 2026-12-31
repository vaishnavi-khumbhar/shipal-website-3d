import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, FileText, Mail, ArrowRight, ShieldCheck } from 'lucide-react'
import { Seo, Reveal, Button, MaskHeading } from '../components/ui.jsx'
import { TARIFFS, TARIFFS_HEAD, COMPANY } from '../data/site.js'

/*
  The five tariff schedules published on shipal.in. Add the figures to each entry's
  `rows` (as [charge, unit, amount]) — the table renders automatically. No figures
  are filled in here so that nothing is misquoted.
*/
const SCHEDULES = TARIFFS.map((t) => ({ ...t, rows: [] }))

const ease = [0.22, 1, 0.36, 1]

/* Tariff hero: text on the left; on the right a stack of "tariff sheets" listing the five
   schedules (no figures — every line says "on request"), with a scanning highlight and a stamp. */
function TariffHero() {
  const mail = `mailto:${COMPANY.email}?subject=${encodeURIComponent('Request: current tariff sheet')}`
  const [a, b] = [TARIFFS_HEAD.split(' & ')[0], TARIFFS_HEAD.split(' & ')[1]]
  return (
    <section className="relative isolate overflow-hidden pb-4 pt-28 sm:pt-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black_60%,transparent)]">
        <div className="absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-sky/15 blur-[120px]" />
        <div className="absolute -left-40 top-40 h-[420px] w-[420px] rounded-full bg-navy/10 blur-[120px]" />
        <div className="dotgrid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
      </div>

      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        {/* LEFT */}
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-sm font-semibold text-navy shadow-[0_10px_30px_-15px_rgba(8,26,61,.45)] ring-1 ring-navy/10">
              <span className="rounded-full bg-gradient-to-r from-navy to-[#2f4fa3] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-white">Tariff</span>
              <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-sky opacity-75" /><span className="relative inline-flex size-2 rounded-full bg-sky" /></span>
              {SCHEDULES.length} published schedules
            </span>
          </Reveal>
          <MaskHeading as="h1" immediate delay={0.3} className="mt-7 font-display text-[clamp(2.3rem,4.2vw,4.4rem)] font-extrabold leading-[1.04] tracking-[-0.02em] text-navy"
            lines={[`${a} &`, <span key="b" className="bg-gradient-to-r from-[#2f4fa3] via-sky-600 to-sky bg-clip-text text-transparent">{b}.</span>]} />
          <Reveal delay={0.5}>
            <p className="mt-8 max-w-xl border-l-[3px] border-sky pl-5 text-[clamp(17px,1.35vw,20px)] leading-relaxed text-navy/75">
              Shipal India’s published tariff schedules. For the current applicable rates on your shipment, request the latest sheet from our team.
            </p>
          </Reveal>
          <Reveal delay={0.6} className="mt-8 flex flex-wrap gap-3 max-sm:[&_a]:px-5">
            <Button href={mail}>Request tariff sheet</Button>
            <Button to="/quote" variant="ghost">Get a quote</Button>
          </Reveal>
          <Reveal delay={0.7} className="mt-8 flex flex-wrap gap-2.5">
            {[[ShieldCheck, 'Latest sheet by email'], [Mail, COMPANY.email]].map(([I, t]) => (
              <span key={t} className="inline-flex items-center gap-2 rounded-2xl bg-white/80 px-3 py-2 text-[13px] font-semibold text-navy ring-1 ring-navy/10 backdrop-blur">
                <span className="grid size-7 place-items-center rounded-lg bg-sky/15 text-sky-600"><I size={15} /></span>{t}
              </span>
            ))}
          </Reveal>
        </div>

        {/* RIGHT: stacked tariff sheets */}
        <motion.div
          initial={{ opacity: 0, y: 40, rotate: 4 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1.1, delay: 0.35, ease }}
          className="relative mx-auto w-full max-w-[520px] pb-8 pt-4 lg:ml-auto lg:mr-0"
        >
          {/* sheets behind */}
          <div aria-hidden className="absolute inset-x-6 bottom-2 top-10 rotate-[5deg] rounded-[1.75rem] bg-gradient-to-br from-navy to-[#2f4fa3] opacity-90 shadow-xl" />
          <div aria-hidden className="absolute inset-x-3 bottom-5 top-7 -rotate-[3deg] rounded-[1.75rem] bg-white shadow-lg ring-1 ring-navy/10" />

          {/* front sheet */}
          <div className="relative overflow-hidden rounded-[1.75rem] bg-white shadow-[0_40px_80px_-35px_rgba(8,26,61,.6)] ring-1 ring-navy/10">
            <div className="flex items-center justify-between bg-gradient-to-r from-[#0a1f4d] via-navy to-[#2f4fa3] px-6 py-5 text-white">
              <span>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-sky">Shipal India</span>
                <span className="mt-0.5 block font-display text-lg font-bold">Tariff Schedule</span>
              </span>
              <span className="grid size-11 place-items-center rounded-xl bg-white/10 ring-1 ring-white/20"><FileText size={20} /></span>
            </div>

            <div className="relative px-6 py-4">
              {/* scanning highlight */}
              <motion.div aria-hidden className="pointer-events-none absolute inset-x-3 h-12 rounded-xl bg-gradient-to-r from-sky/0 via-sky/15 to-sky/0"
                initial={{ top: 16 }} animate={{ top: [16, 16 + 4 * 52, 16] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2 }} />
              <ul className="relative">
                {SCHEDULES.map((t, i) => (
                  <motion.li key={t.t}
                    initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 + i * 0.12, duration: 0.5, ease }}
                    className="flex h-[52px] items-center gap-3 border-b border-dashed border-navy/15 last:border-0">
                    <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-navy/5 font-display text-xs font-bold text-navy">{String(i + 1).padStart(2, '0')}</span>
                    <span className="min-w-0 flex-1 truncate text-[14.5px] font-semibold text-navy">{t.t.replace(/^Shipal India /, '')}</span>
                    <span className="shrink-0 rounded-full bg-sky/10 px-2.5 py-1 text-[11px] font-semibold text-sky-600">On request</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-navy/10 bg-[#f4f7fc] px-6 py-4">
              <span className="text-[12px] font-medium text-slate">Latest rates shared by our team</span>
              <a href={mail} className="inline-flex items-center gap-1.5 text-sm font-bold text-navy hover:text-sky-600">Request <ArrowRight size={15} /></a>
            </div>
          </div>

          {/* stamp */}
          <motion.div
            initial={{ opacity: 0, scale: 1.6, rotate: -30 }}
            animate={{ opacity: 1, scale: 1, rotate: -14 }}
            transition={{ delay: 1.6, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
            className="absolute -right-2 -top-3 grid size-[84px] place-items-center sm:size-[104px] rounded-full border-[3px] border-double border-sky bg-white/90 text-center shadow-lg backdrop-blur sm:-right-6"
          >
            <span className="font-display text-[11px] font-extrabold uppercase leading-tight tracking-wider text-sky-600">Official<br /><span className="text-base text-navy">Tariff</span><br />Shipal</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default function Tariffs() {
  const [open, setOpen] = useState(0)
  return (
    <>
      <Seo
        title="Tariffs & Surcharges | Terminal Handling, Detention, Local Charges – Shipal"
        description="Shipal India tariffs: terminal handling charges, detention charges, local charges, export haulage and import haulage."
        path="/tariffs"
      />
      <TariffHero />

      <section className="container-x py-16 sm:py-24">
        <div className="divide-y divide-navy/10 border-y border-navy/10">
          {SCHEDULES.map((t, i) => {
            const isOpen = open === i
            return (
              <Reveal key={t.t} delay={i * 0.05}>
                <div>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`tariff-${i}`}
                    className="group flex w-full items-center justify-between gap-6 py-7 text-left sm:py-9"
                  >
                    <span className="flex items-center gap-5">
                      <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-md transition ${isOpen ? 'bg-navy text-white' : 'bg-sky-50 text-sky-600 group-hover:bg-sky group-hover:text-white'}`}><FileText size={20} /></span>
                      <span className="font-display text-xl font-semibold text-navy sm:text-3xl">{t.t}</span>
                    </span>
                    <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border border-navy/15 text-navy transition duration-500 ${isOpen ? 'rotate-45 bg-navy text-white' : ''}`}><Plus size={18} /></span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`tariff-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-9 sm:pl-[68px]">
                          {t.d && <p className="max-w-2xl text-slate">{t.d}</p>}
                          {t.rows.length > 0 ? (
                            <div className="mt-6 overflow-x-auto rounded-md border border-navy/10">
                              <table className="w-full min-w-[480px] text-left text-sm">
                                <thead className="bg-mist text-navy"><tr><th className="p-4">Charge</th><th className="p-4">Unit</th><th className="p-4 text-right">Amount</th></tr></thead>
                                <tbody>{t.rows.map((r) => <tr key={r[0]} className="border-t border-navy/10"><td className="p-4">{r[0]}</td><td className="p-4">{r[1]}</td><td className="p-4 text-right font-medium">{r[2]}</td></tr>)}</tbody>
                              </table>
                            </div>
                          ) : (
                            <div className="mt-6 flex flex-col gap-4 rounded-md bg-sky-50 p-6 sm:flex-row sm:items-center sm:justify-between">
                              <p className="text-navy">Current rates for this schedule are shared on request.</p>
                              <a href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(`Request: ${t.t}`)}`} className="shrink-0 rounded-full bg-navy px-5 py-2.5 text-sm font-medium text-white hover:bg-sky-600">Request rates</a>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            )
          })}
        </div>
        <p className="mt-6 text-sm text-slate">Charges are subject to change. Contact {COMPANY.email} or {COMPANY.mobile} to confirm rates before shipping.</p>
      </section>
    </>
  )
}