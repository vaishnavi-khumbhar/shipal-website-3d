import { useEffect, useRef, useState } from 'react';
import { HeroSlide, HeroLine } from '../components/HeroMotion.jsx';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search, Loader2, PackageSearch, MapPin, Flag as FlagIcon, CalendarClock, Radio, Mail, Phone, CircleDot, Hourglass, Check, Plus, Trash2,
  ChevronDown, Container, Package, Ship as ShipIcon, Plane, ClipboardCheck, Truck as TruckIcon, FileCheck2, PackageCheck, ArrowRight,
} from 'lucide-react';
import { api, ApiUnavailable } from '../lib/api';
import { company } from '../data/content.js';
import { STATS, pexelsUrl, imageByKey } from '../data/site.js';
import { SEA_PORTS, AIRPORTS, AIR_CARGO_TYPES } from '../data/ports.js';
import PlaceInput from '../components/PlaceInput.jsx';
import { Seo, Video, Counter, ScaleImage, breadcrumbLd, ease } from '../components/ui';

const BASE = import.meta.env.BASE_URL;
// Hero background: HD port photo from Pexels (local copy underneath if Pexels can't load).
const HERO_PX = 1427541;

/* ---------- Tracking ---------- */
const TRACK_BY = [
  { id: 'container', label: 'Container No', ph: 'e.g. MSCU1234567', re: /^[A-Za-z]{4}\s?\d{7}$/, err: 'Container numbers are 4 letters + 7 digits (e.g. MSCU1234567).' },
  { id: 'bl', label: 'BL No', ph: 'Bill of Lading number', re: /^[A-Za-z0-9\-/ ]{6,30}$/, err: 'Please enter a valid Bill of Lading number.' },
  { id: 'awb', label: 'AWB No (Air)', ph: 'e.g. 176-12345675', re: /^\d{3}[-\s]?\d{8}$/, err: 'AWB numbers are 11 digits (e.g. 176-12345675).' },
  { id: 'ref', label: 'Shipal Ref No', ph: 'Your Shipal reference number', re: /^[A-Za-z0-9\-/ ]{4,30}$/, err: 'Please enter a valid reference number (4–30 letters or digits).' },
];
const TRACK_STEPS = [[ClipboardCheck, 'Booked'], [TruckIcon, 'Picked up'], [ShipIcon, 'In transit'], [FileCheck2, 'Customs'], [PackageCheck, 'Delivered']];

/* ---------- Freight quote ---------- */
const SIZES = ['20ft', '40ft', '40ft HC', '45ft HC'];
const TYPES = ['Standard (Dry)', 'Refrigerated (Reefer)', 'Open Top', 'Flat Rack', 'ISO Tank', 'Open Side (One Door Open)'];
const newGroup = () => ({ size: '20ft', count: 1, type: TYPES[0], weight: '', commodity: '' });
// Closest option in the full enquiry form, so the first container group carries over.
const toFormContainer = ({ size, type }) => ({
  '20ft|Standard (Dry)': '20" GP', '40ft|Standard (Dry)': '40" GP', '40ft HC|Standard (Dry)': '40" HC',
  '20ft|Refrigerated (Reefer)': '20" RF', '40ft|Refrigerated (Reefer)': '40" RF', '40ft HC|Refrigerated (Reefer)': '40" RF',
  '20ft|Open Top': '20" Open Top', '20ft|Flat Rack': '20" FR',
}[`${size}|${type}`] || '');

function Chip({ on, children, ...p }) {
  return (
    <button type="button" aria-pressed={on} {...p} className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg border px-3 text-[14px] font-semibold transition ${on ? 'border-sky bg-sky-50 text-sky-600' : 'border-line bg-white text-navy hover:border-sky/50'}`}>
      {on && <Check size={14} />}{children}
    </button>
  );
}

function usePopup() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const off = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', off);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', off); document.removeEventListener('keydown', esc); };
  }, [open]);
  return { open, setOpen, ref };
}

// Container picker (sea / FCL): size, count, type, weight and commodity per group.
function ContainerPicker({ groups, setGroups }) {
  const { open, setOpen, ref } = usePopup();
  const [draft, setDraft] = useState(groups);
  const upd = (i, k, v) => setDraft((g) => g.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
  const total = groups.reduce((n, g) => n + (Number(g.count) || 0), 0);
  const summary = groups.length === 1 ? `${groups[0].count} × ${groups[0].size}, ${groups[0].type.replace(/ \(.*\)/, '')}` : `${total} containers · ${groups.length} groups`;
  return (
    <div ref={ref} className="relative">
      <button type="button" onClick={() => { setDraft(groups); setOpen((o) => !o); }} aria-expanded={open} className="field flex min-h-[58px] items-center gap-3 text-left">
        <Container size={17} className="shrink-0 text-sky-600" />
        <span className="min-w-0 flex-1"><span className="block text-[12px] font-medium text-slate">Containers</span><span className="block truncate font-medium text-ink">{summary}</span></span>
        <ChevronDown size={17} className={`shrink-0 text-slate transition ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.2 }}
            className="absolute right-0 top-full z-40 mt-2 w-[min(580px,calc(100vw-2rem))] rounded-2xl border border-navy/10 bg-white p-3 shadow-[0_40px_80px_-30px_rgba(8,26,61,.5)]">
            <div className="max-h-[min(460px,60vh)] space-y-3 overflow-y-auto pr-1">
              {draft.map((g, i) => (
                <div key={i} className="rounded-xl border border-line p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-display font-bold text-navy">Container Group {i + 1}</p>
                    {draft.length > 1 && <button type="button" onClick={() => setDraft((d) => d.filter((_, j) => j !== i))} aria-label="Remove group" className="grid size-8 place-items-center rounded-full text-slate hover:bg-red-50 hover:text-red-600"><Trash2 size={15} /></button>}
                  </div>
                  <div className="mt-3 grid gap-4 sm:grid-cols-[1.3fr_1fr]">
                    <div><p className="mb-2 text-sm font-medium text-ink">Container Size</p><div className="flex flex-wrap gap-2">{SIZES.map((s) => <Chip key={s} on={g.size === s} onClick={() => upd(i, 'size', s)}>{s}</Chip>)}</div></div>
                    <label className="block"><span className="mb-2 block text-sm font-medium text-ink">No. of Container/s</span><input type="number" min="1" value={g.count} onChange={(e) => upd(i, 'count', Math.max(1, Number(e.target.value) || 1))} className="field !py-2.5" /></label>
                  </div>
                  <p className="mb-2 mt-4 text-sm font-medium text-ink">Container Type</p>
                  <div className="flex flex-wrap gap-2">{TYPES.map((t) => <Chip key={t} on={g.type === t} onClick={() => upd(i, 'type', t)}>{t}</Chip>)}</div>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <label className="relative block"><span className="mb-2 block text-sm font-medium text-ink">Total Weight per Ctr. (MT)</span><input type="number" min="0" step="any" value={g.weight} onChange={(e) => upd(i, 'weight', e.target.value)} placeholder="Type here…" className="field !py-2.5 !pr-12" /><span className="absolute bottom-3 right-4 text-sm font-semibold text-slate">MT</span></label>
                    <label className="block"><span className="mb-2 block text-sm font-medium text-ink">Commodity</span><input value={g.commodity} onChange={(e) => upd(i, 'commodity', e.target.value)} placeholder="Commodity: General" className="field !py-2.5" /></label>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between gap-3 border-t border-line pt-3">
              <button type="button" onClick={() => setDraft((d) => [...d, newGroup()])} className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line px-4 text-sm font-semibold text-navy hover:border-sky"><Plus size={15} />Add Another Group</button>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => setOpen(false)} className="min-h-10 px-3 text-sm font-semibold text-slate underline underline-offset-2 hover:text-navy">Cancel</button>
                <button type="button" onClick={() => { setGroups(draft); setOpen(false); }} className="min-h-10 rounded-full bg-gradient-to-r from-navy to-sky-600 px-6 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(8,120,200,.8)]">Apply</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Package picker (air / LCL): pieces, weight, cargo type and commodity.
function PackagePicker({ pack, setPack }) {
  const { open, setOpen, ref } = usePopup();
  const [d, setD] = useState(pack);
  const summary = `${pack.pieces} pkg${pack.pieces > 1 ? 's' : ''}${pack.weight ? ` · ${pack.weight} kg` : ''} · ${pack.cargo}`;
  return (
    <div ref={ref} className="relative">
      <button type="button" onClick={() => { setD(pack); setOpen((o) => !o); }} aria-expanded={open} className="field flex min-h-[58px] items-center gap-3 text-left">
        <Package size={17} className="shrink-0 text-sky-600" />
        <span className="min-w-0 flex-1"><span className="block text-[12px] font-medium text-slate">Packages</span><span className="block truncate font-medium text-ink">{summary}</span></span>
        <ChevronDown size={17} className={`shrink-0 text-slate transition ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.2 }}
            className="absolute right-0 top-full z-40 mt-2 w-[min(520px,calc(100vw-2rem))] rounded-2xl border border-navy/10 bg-white p-4 shadow-[0_40px_80px_-30px_rgba(8,26,61,.5)]">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block"><span className="mb-2 block text-sm font-medium text-ink">No. of Packages</span><input type="number" min="1" value={d.pieces} onChange={(e) => setD({ ...d, pieces: Math.max(1, Number(e.target.value) || 1) })} className="field !py-2.5" /></label>
              <label className="relative block"><span className="mb-2 block text-sm font-medium text-ink">Total Weight (kg)</span><input type="number" min="0" step="any" value={d.weight} onChange={(e) => setD({ ...d, weight: e.target.value })} placeholder="Type here…" className="field !py-2.5 !pr-12" /><span className="absolute bottom-3 right-4 text-sm font-semibold text-slate">KG</span></label>
            </div>
            <p className="mb-2 mt-4 text-sm font-medium text-ink">Cargo Type</p>
            <div className="flex flex-wrap gap-2">{AIR_CARGO_TYPES.map((t) => <Chip key={t.id} on={d.cargo === t.name} onClick={() => setD({ ...d, cargo: t.name })}>{t.name}</Chip>)}</div>
            <label className="mt-4 block"><span className="mb-2 block text-sm font-medium text-ink">Commodity</span><input value={d.commodity} onChange={(e) => setD({ ...d, commodity: e.target.value })} placeholder="Commodity: General" className="field !py-2.5" /></label>
            <div className="mt-4 flex justify-end gap-2 border-t border-line pt-3">
              <button type="button" onClick={() => setOpen(false)} className="min-h-10 px-3 text-sm font-semibold text-slate underline underline-offset-2 hover:text-navy">Cancel</button>
              <button type="button" onClick={() => { setPack(d); setOpen(false); }} className="min-h-10 rounded-full bg-gradient-to-r from-navy to-sky-600 px-6 text-sm font-semibold text-white">Apply</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function QuotePanel() {
  const nav = useNavigate();
  const [mode, setMode] = useState('sea');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [groups, setGroups] = useState([newGroup()]);
  const [pack, setPack] = useState({ pieces: 1, weight: '', cargo: AIR_CARGO_TYPES[0].name, commodity: '' });
  const [err, setErr] = useState({});
  const go = (e) => {
    e.preventDefault();
    const er = { from: !from.trim(), to: !to.trim() };
    setErr(er);
    if (er.from || er.to) return;
    const q = { mode, pol: from, pod: to };
    if (mode === 'sea') {
      const g = groups[0];
      Object.assign(q, { container: toFormContainer(g), containers: String(g.count), weight: g.weight, commodity: g.commodity,
        notes: groups.map((x, i) => `Group ${i + 1}: ${x.count} × ${x.size} ${x.type}${x.weight ? `, ${x.weight} MT/ctr` : ''}${x.commodity ? `, ${x.commodity}` : ''}`).join('\n') });
    } else {
      Object.assign(q, { weight: pack.weight ? String(Number(pack.weight) / 1000) : '', commodity: pack.commodity,
        notes: `${pack.pieces} package(s)${pack.weight ? `, ${pack.weight} kg total` : ''}, ${pack.cargo}` });
    }
    nav(`/quote?${new URLSearchParams(Object.fromEntries(Object.entries(q).filter(([, v]) => v)))}`);
  };
  const places = mode === 'air' ? AIRPORTS : SEA_PORTS;
  return (
    <form onSubmit={go}>
      <div role="radiogroup" aria-label="Shipment type" className="mb-4 flex flex-wrap gap-2">
        {[['sea', 'Containers (FCL)', ShipIcon], ['air', 'Packages (Air)', Plane]].map(([v, l, I]) => (
          <Chip key={v} on={mode === v} onClick={() => { setMode(v); setFrom(''); setTo(''); }}><I size={14} />{l}</Chip>
        ))}
      </div>
      <div className="grid gap-3 lg:grid-cols-[1fr_1fr_1fr]">
        <PlaceInput value={from} onChange={(v) => { setFrom(v); setErr((x) => ({ ...x, from: false })); }} places={places} kind={mode} label="From Port or City" placeholder="Type port, city or code" invalid={err.from} inputClassName="min-h-[58px]" />
        <PlaceInput value={to} onChange={(v) => { setTo(v); setErr((x) => ({ ...x, to: false })); }} places={places} kind={mode} label="Deliver to Port or City" placeholder="Type port, city or code" invalid={err.to} inputClassName="min-h-[58px]" />
        {mode === 'sea' ? <ContainerPicker groups={groups} setGroups={setGroups} /> : <PackagePicker pack={pack} setPack={setPack} />}
      </div>
      {(err.from || err.to) && <p className="mt-2 text-sm text-red-600">Please choose both the origin and the destination.</p>}
      <div className="mt-5 flex flex-col items-center gap-2">
        <button className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-gradient-to-r from-navy to-sky-600 px-8 font-semibold text-white shadow-[0_14px_30px_-12px_rgba(8,120,200,.8)] transition hover:brightness-110">
          <Search size={18} />Get Freight Quote<ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
        </button>
        <p className="text-xs text-slate">Our team replies with rates and schedules — Mon–Sat, 9:45 AM – 6:30 PM.</p>
      </div>
    </form>
  );
}

export default function Tracking() {
  const [tab, setTab] = useState('track');
  const [by, setBy] = useState(TRACK_BY[0]);
  const [id, setId] = useState('');
  const [state, setState] = useState({ s: 'idle' });
  const resultsRef = useRef(null);
  const crumbs = [{ label: 'Cargo Tracking', to: '/tracking' }];

  async function track(e) {
    e.preventDefault();
    const v = id.trim();
    if (!by.re.test(v)) return setState({ s: 'invalid' });
    setState({ s: 'loading' });
    try { const data = await api.track(v); setState(data?.found === false ? { s: 'notfound' } : { s: 'ok', data }); }
    catch (ex) { setState({ s: ex instanceof ApiUnavailable ? 'unconfigured' : 'error' }); }
    setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 150);
  }

  return (
    <>
      <Seo title="Cargo Tracking – Track by Container, BL, AWB or Reference No | Shipal" description="Track your Shipal shipment by container number, Bill of Lading, air waybill or Shipal reference number, or get an instant freight quote." path="/tracking" jsonLd={breadcrumbLd([{ label: 'Home', to: '/' }, ...crumbs])} />

      {/* ---------- Hero: faded port photo, search card on top ---------- */}
      <section
        className="relative isolate pt-32 sm:pt-40"
        style={{
          backgroundImage: `linear-gradient(180deg,#fff 0%,rgba(255,255,255,.94) 34%,rgba(240,248,253,.78) 62%,rgba(225,241,251,.45) 100%), url(${pexelsUrl(HERO_PX, 1920)}), url(${BASE}images/port.webp)`,
          backgroundSize: 'cover, cover, cover',
          backgroundPosition: 'center, center 75%, center 75%',
        }}
      >
        <div className="container-x relative">
          <HeroSlide from="left" delay={0.05}>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm"><Link to="/" className="text-slate hover:text-navy">Home</Link><span className="text-slate/50">/</span><span className="eyebrow">Cargo Tracking</span></nav>
          </HeroSlide>
          <HeroSlide from="left" delay={0.15}><p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-sky-600">Track your cargo</p></HeroSlide>
          <HeroSlide from="left" delay={0.3}><h1 className="mt-2 max-w-4xl font-display text-4xl font-bold leading-tight text-navy sm:text-5xl lg:text-6xl">Track Shipments — <span className="text-sky-600">Sea &amp; Air</span></h1></HeroSlide>
          <HeroLine delay={0.8} className="mt-5" />
          <HeroSlide from="left" delay={0.45}><p className="lead mt-5 max-w-3xl">Search by container, Bill of Lading, air waybill or Shipal reference number — or plan your next shipment and get a quote.</p></HeroSlide>

          {/* tabs sitting on the card's top edge */}
          <HeroSlide from="up" delay={0.6} duration={1.2} className="relative z-20 mt-12">
            <div role="tablist" aria-label="What would you like to do?" className="absolute left-1/2 top-0 z-20 flex -translate-x-1/2 -translate-y-1/2 gap-1 rounded-full bg-white p-1.5 shadow-[0_14px_40px_-16px_rgba(8,26,61,.4)] ring-1 ring-navy/5">
              {[['track', 'Track Shipment', PackageSearch], ['quote', 'Get Freight Quote', ShipIcon]].map(([v, l, I]) => (
                <button key={v} type="button" role="tab" aria-selected={tab === v} onClick={() => setTab(v)} className={`relative inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-semibold transition sm:px-6 sm:text-[16px] ${tab === v ? 'text-navy' : 'text-slate hover:text-navy'}`}>
                  {tab === v && <motion.span layoutId="trk-tab" className="absolute inset-0 rounded-full bg-sky-50 ring-1 ring-sky/25" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                  <I size={16} className="relative text-sky-600" /><span className="relative">{l}</span>
                </button>
              ))}
            </div>

            <div className="relative rounded-[28px] border border-white bg-white/95 px-4 pb-6 pt-12 shadow-[0_40px_90px_-40px_rgba(8,26,61,.45)] backdrop-blur-sm sm:px-8 sm:pb-8 sm:pt-14">
              <AnimatePresence mode="wait">
                {tab === 'track' ? (
                  <motion.form key="track" onSubmit={track} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3, ease }}>
                    <div role="radiogroup" aria-label="Track by" className="mb-4 flex flex-wrap items-center gap-2">
                      <span className="mr-1 text-sm font-semibold text-ink">Track by:</span>
                      {TRACK_BY.map((b) => <Chip key={b.id} on={by.id === b.id} onClick={() => { setBy(b); setState({ s: 'idle' }); }}>{b.label}</Chip>)}
                    </div>
                    <div className="flex flex-col gap-3 sm:flex-row">
                      <label htmlFor="trk" className="sr-only">{by.label}</label>
                      <div className="relative flex-1">
                        <PackageSearch className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-sky-600" />
                        <input id="trk" value={id} onChange={(e) => { setId(e.target.value); if (state.s === 'invalid') setState({ s: 'idle' }); }} placeholder={by.ph} autoComplete="off" className={`field min-h-[58px] !pl-12 text-[18px] ${state.s === 'invalid' ? 'field-error' : ''}`} />
                      </div>
                      <button disabled={state.s === 'loading'} className="inline-flex min-h-[58px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-navy to-sky-600 px-9 font-semibold text-white shadow-[0_14px_30px_-12px_rgba(8,120,200,.8)] transition hover:brightness-110 disabled:opacity-70">
                        {state.s === 'loading' ? <Loader2 className="size-5 animate-spin" /> : <Search className="size-5" />}Track
                      </button>
                    </div>
                    {state.s === 'invalid' && <p className="mt-2 text-sm text-red-600">{by.err}</p>}
                  </motion.form>
                ) : (
                  <motion.div key="quote" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3, ease }}>
                    <QuotePanel />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </HeroSlide>
        </div>

        {/* stats strip */}
        <div className="mt-12 border-y border-white/70 bg-gradient-to-r from-sky-50/90 via-white/85 to-sky-50/90 backdrop-blur-sm">
          <dl className="container-x grid grid-cols-2 gap-6 py-7 md:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.l} className="text-center">
                <dt className="sr-only">{s.l}</dt>
                <dd className="font-display text-3xl font-bold text-navy sm:text-4xl"><Counter to={s.n} suffix={s.suffix} className="bg-gradient-to-r from-navy to-sky-600 bg-clip-text text-transparent" /></dd>
                <dd className="mt-1 text-sm text-slate sm:text-[16px]">{s.l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- Results ---------- */}
      <section ref={resultsRef} className="scroll-mt-28 pt-14">
        <div className="wrap">
          <h2 className="font-display text-xl font-bold text-heading">Tracking Results:</h2>
          <AnimatePresence mode="wait">
            <motion.div key={state.s} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease }} className="mt-6">
              {state.s === 'ok' ? (
                <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
                  <div className="card p-8">
                    <p className="text-sm font-semibold text-heading">{by.label}</p>
                    <p className="font-display text-2xl font-bold text-ink">{state.data.id}</p>
                    <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-mist px-3.5 py-1.5 text-sm font-semibold text-heading"><Radio className="size-4" />{state.data.status}</span>
                    <dl className="mt-7 space-y-4">
                      {[[MapPin, 'Origin', state.data.origin], [FlagIcon, 'Destination', state.data.destination], [CalendarClock, 'Estimated delivery', state.data.eta ? `${state.data.eta} (as supplied by carrier)` : 'Not provided by carrier']].map(([I, k, v]) => (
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
                      <a href={`mailto:${company.email}?subject=${encodeURIComponent(`Cargo status – ${by.label}: ${id}`)}`} className="inline-flex min-h-12 items-center gap-2 rounded-full btn-logo px-6 font-semibold text-white shadow-glow"><Mail className="size-4" />Email for status</a>
                      <a href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(`Hello Shipal, please share the status of ${by.label}: ${id}`)}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full btn-logo px-6 font-semibold text-white">WhatsApp us</a>
                      <a href="tel:+919833858509" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line px-6 font-semibold text-navy"><Phone className="size-4" />+91 9833858509</a>
                    </div>
                  </div>
                  <Video k="takeoff" className="aspect-[4/3] h-full lg:aspect-auto" />
                </div>
              ) : (
                <p className="rounded-3xl border border-dashed border-line p-8 text-center text-muted">No tracking results yet. Enter a container, BL, AWB or reference number above.</p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ---------- How tracking works: photo card with the journey stages on top ---------- */}
      <section className="pb-20 pt-16 sm:pb-28 sm:pt-20">
        <div className="container-x"><p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-600">How your shipment moves</p></div>
        <ScaleImage image={imageByKey('hero')} steps={TRACK_STEPS} chips={['Container No', 'BL No', 'AWB No', 'Sea · Air']} className="!mt-6" />
      </section>
    </>
  );
}