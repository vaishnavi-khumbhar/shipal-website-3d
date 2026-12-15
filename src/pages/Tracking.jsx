import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, Loader2, PackageSearch, MapPin, Flag, CalendarClock, Radio, Mail, Phone, CircleDot, Hourglass } from 'lucide-react';
import { api, ApiUnavailable } from '../lib/api';
import { company } from '../data/content.js';
import { ClipboardCheck, Truck as TruckIcon, Ship as ShipIcon, FileCheck2, PackageCheck } from 'lucide-react';
import { Seo, PageHero, Reveal, CtaBand, Video, breadcrumbLd, ease } from '../components/ui';

const idRe = /^[A-Za-z0-9\-/ ]{4,30}$/;
const by = ['Reference No', 'Container No', 'All'];

const TRACK_STEPS = [[ClipboardCheck, 'Booked'], [TruckIcon, 'Picked up'], [ShipIcon, 'In transit'], [FileCheck2, 'Customs'], [PackageCheck, 'Delivered']];

export default function Tracking() {
  const [id, setId] = useState('');
  const [mode, setMode] = useState(by[0]);
  const [state, setState] = useState({ s: 'idle' });
  const crumbs = [{ label: 'Cargo Tracking', to: '/tracking' }];

  async function track(e) {
    e.preventDefault();
    const v = id.trim();
    if (!idRe.test(v)) return setState({ s: 'invalid' });
    setState({ s: 'loading' });
    try { const data = await api.track(v); setState(data?.found === false ? { s: 'notfound' } : { s: 'ok', data }); }
    catch (ex) { setState({ s: ex instanceof ApiUnavailable ? 'unconfigured' : 'error' }); }
  }

  return (
    <>
      <Seo title="Cargo Tracking – Track by Reference or Container No | Shipal" description="Track your Shipal cargo by reference number or container number." path="/tracking" jsonLd={breadcrumbLd([{ label: 'Home', to: '/' }, ...crumbs])} />
      <PageHero image="hero" chips={['Reference No', 'Container No', 'Sea · Air · Road']} steps={TRACK_STEPS} title="Cargo *Tracking*" text="Search by reference number or container number. Live tracking is coming soon — our team shares the latest status on request." crumbs={crumbs}>
        <Reveal delay={0.5}>
          <form onSubmit={track} className="mt-12 rounded-[32px] border border-line bg-white p-3 shadow-lift sm:p-4">
            <div role="radiogroup" aria-label="Search by" className="flex flex-wrap gap-2 px-1 pb-3">
              <span className="self-center pr-2 text-sm font-semibold text-ink">Search by:</span>
              {by.map((b) => (
                <button key={b} type="button" role="radio" aria-checked={mode === b} onClick={() => setMode(b)} className={`relative min-h-10 rounded-full px-4 text-sm font-semibold transition ${mode === b ? 'text-white' : 'text-ink hover:bg-soft'}`}>
                  {mode === b && <motion.span layoutId="trk-mode" className="absolute inset-0 rounded-full bg-brand" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                  <span className="relative">{b}</span>
                </button>
              ))}
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="trk" className="sr-only">Tracking number</label>
              <div className="relative flex-1">
                <PackageSearch className="absolute left-5 top-1/2 size-5 -translate-y-1/2 text-heading" />
                <input id="trk" value={id} onChange={(e) => setId(e.target.value)} placeholder={mode === 'Container No' ? 'Please enter your container number' : 'Please enter your reference number'} className="h-16 w-full rounded-[22px] bg-soft pl-13 pr-4 text-[17px] text-ink outline-none focus:ring-4 focus:ring-brand/20" style={{ paddingLeft: 52 }} autoComplete="off" />
              </div>
              <button disabled={state.s === 'loading'} className="inline-flex h-16 items-center justify-center gap-2 rounded-[22px] btn-logo px-9 font-semibold text-white transition disabled:opacity-70">
                {state.s === 'loading' ? <Loader2 className="size-5 animate-spin" /> : <Search className="size-5" />}Search
              </button>
            </div>
            {state.s === 'invalid' && <p className="px-2 pt-3 text-sm text-red-600">Please enter a valid number (4–30 letters, numbers or dashes).</p>}
          </form>
        </Reveal>
      </PageHero>

      <section className="sec !pt-14">
        <div className="wrap">
          <h2 className="font-display text-xl font-bold text-heading">Tracking Results:</h2>
          <AnimatePresence mode="wait">
            <motion.div key={state.s} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease }} className="mt-6">
              {state.s === 'ok' ? (
                <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
                  <div className="card p-8">
                    <p className="text-sm font-semibold text-heading">{mode}</p>
                    <p className="font-display text-2xl font-bold text-ink">{state.data.id}</p>
                    <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-mist px-3.5 py-1.5 text-sm font-semibold text-heading"><Radio className="size-4" />{state.data.status}</span>
                    <dl className="mt-7 space-y-4">
                      {[[MapPin, 'Origin', state.data.origin], [Flag, 'Destination', state.data.destination], [CalendarClock, 'Estimated delivery', state.data.eta ? `${state.data.eta} (as supplied by carrier)` : 'Not provided by carrier']].map(([I, k, v]) => (
                        <div key={k} className="flex gap-3"><I className="mt-0.5 size-5 text-heading" /><div><dt className="text-sm text-muted">{k}</dt><dd className="font-semibold text-ink">{v || '—'}</dd></div></div>
                      ))}
                    </dl>
                  </div>
                  <div className="card p-8">
                    <h3 className="text-xl font-bold">Shipment journey</h3>
                    <ol className="relative mt-8 space-y-6 pl-8">
                      <span className="absolute bottom-2 left-[11px] top-2 w-0.5 bg-line" />
                      {(state.data.events || []).map((ev, i) => (
                        <motion.li key={i} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 * i }} className="relative">
                          <span className={`absolute -left-8 top-0.5 grid size-6 place-items-center rounded-full ${i === 0 ? 'bg-brand text-white' : 'bg-white text-heading ring-2 ring-brand/40'}`}><CircleDot className="size-3" /></span>
                          <p className="font-semibold text-ink">{ev.description}</p><p className="text-sm text-muted">{[ev.location, ev.time && new Date(ev.time).toLocaleString()].filter(Boolean).join(' · ')}</p>
                        </motion.li>
                      ))}
                    </ol>
                  </div>
                </div>
              ) : ['unconfigured', 'notfound', 'error'].includes(state.s) ? (
                <div className="grid items-center gap-8 overflow-hidden rounded-[32px] border border-line lg:grid-cols-[1.2fr_1fr]">
                  <div className="p-8 sm:p-12">
                    <span className="inline-flex items-center gap-2 rounded-full bg-mist px-3.5 py-1.5 text-sm font-semibold text-heading"><Hourglass className="size-4" />{state.s === 'unconfigured' ? 'Coming Soon' : 'No tracking results found.'}</span>
                    <h3 className="mt-5 text-3xl font-extrabold">{state.s === 'unconfigured' ? 'Live tracking is coming soon' : state.s === 'notfound' ? 'No tracking results found.' : 'Tracking is temporarily unavailable'}</h3>
                    <p className="lead mt-3">We only show real carrier data — never estimates or sample results. Our team will share your shipment's latest status directly.</p>
                    <div className="mt-7 flex flex-wrap gap-3">
                      <a href={`mailto:${company.email}?subject=${encodeURIComponent(`Cargo status – ${mode}: ${id}`)}`} className="inline-flex min-h-12 items-center gap-2 rounded-full btn-logo px-6 font-semibold text-white shadow-glow"><Mail className="size-4" />Email for status</a>
                      <a href="tel:+912244553345" className="inline-flex min-h-12 items-center gap-2 rounded-full btn-logo px-6 font-semibold text-white"><Phone className="size-4" />+022-44553345</a>
                    </div>
                  </div>
                  <Video k="takeoff" className="aspect-[4/3] h-full lg:aspect-auto" />
                </div>
              ) : (
                <p className="rounded-3xl border border-dashed border-line p-8 text-center text-muted">No tracking results found. Enter a reference or container number above.</p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

    </>
  );
}