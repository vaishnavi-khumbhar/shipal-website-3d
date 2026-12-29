import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, FileText } from 'lucide-react'
import { Seo, PageHero, Reveal, Button } from '../components/ui.jsx'
import { TARIFFS, TARIFFS_HEAD, COMPANY } from '../data/site.js'

/*
  The five tariff schedules published on shipal.in. Add the figures to each entry's
  `rows` (as [charge, unit, amount]) — the table renders automatically. No figures
  are filled in here so that nothing is misquoted.
*/
const SCHEDULES = TARIFFS.map((t) => ({ ...t, rows: [] }))

export default function Tariffs() {
  const [open, setOpen] = useState(0)
  return (
    <>
      <Seo
        title="Tariffs & Surcharges | Terminal Handling, Detention, Local Charges – Shipal"
        description="Shipal India tariffs: terminal handling charges, detention charges, local charges, export haulage and import haulage."
        path="/tariffs"
      />
      {/* heading eka line madhe */}
      <div className="[&_:has(>h1)]:!max-w-none [&_h1]:!max-w-none [&_h1]:!whitespace-nowrap [&_h1]:!text-[length:clamp(1.6rem,7vw,6rem)] [&_h1_span]:!pb-[0.12em]">
        <PageHero eyebrow="Tariff" title={`${TARIFFS_HEAD}.`} intro="Shipal India’s published tariff schedules. For the current applicable rates on your shipment, request the latest sheet from our team.">
          <Button href={`mailto:${COMPANY.email}?subject=${encodeURIComponent('Request: current tariff sheet')}`} variant="ghost">Request tariff sheet</Button>
        </PageHero>
      </div>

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