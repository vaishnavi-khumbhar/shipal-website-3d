import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, Clock, MapPin, ExternalLink, Loader2, Send, CheckCircle2, AlertTriangle, Navigation, Ship } from 'lucide-react';
import { company, offices } from '../data/content.js';
import { LAND } from '../data/officeMapLand.js';
import { api, ApiUnavailable } from '../lib/api';
import { Seo, Tilt, PageHero, Reveal, MaskHeading, Button, SectionHead, breadcrumbLd, SITE, fadeUp, stagger, ease } from '../components/ui';
import { WhatsAppIcon } from '../components/Social';

function ContactForm() {
  const [d, setD] = useState({});
  const [err, setErr] = useState({});
  const [status, setStatus] = useState('idle');
  const set = (k) => (e) => { setD((x) => ({ ...x, [k]: e.target.value })); setErr((x) => ({ ...x, [k]: undefined })); };
  async function submit(e) {
    e.preventDefault();
    const er = {};
    if (!d.name?.trim()) er.name = 'Please enter your name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email || '')) er.email = 'Please enter a valid email';
    if (!d.message?.trim() || d.message.trim().length < 10) er.message = 'Please write a short message';
    setErr(er); if (Object.keys(er).length) return;
    setStatus('sending');
    try { await api.quote({ type: 'contact', ...d }); setStatus('ok'); }
    catch (ex) { setStatus(ex instanceof ApiUnavailable ? 'unavailable' : 'error'); }
  }
  const mailto = `mailto:${company.email}?subject=${encodeURIComponent(d.subject || 'Website enquiry')}&body=${encodeURIComponent(`${d.message || ''}\n\n${d.name || ''}\n${d.phone || ''}`)}`;
  const field = (k, label, type = 'text', req, auto) => (
    <div>
      <label htmlFor={`c-${k}`} className="label">{label}{req && <span className="text-heading">&nbsp;*</span>}</label>
      {type === 'textarea'
        ? <textarea id={`c-${k}`} rows={5} value={d[k] || ''} onChange={set(k)} className={`field resize-y ${err[k] ? 'field-error' : ''}`} aria-invalid={!!err[k]} />
        : <input id={`c-${k}`} type={type} autoComplete={auto} value={d[k] || ''} onChange={set(k)} className={`field ${err[k] ? 'field-error' : ''}`} aria-invalid={!!err[k]} />}
      {err[k] && <p className="mt-1.5 text-sm text-red-600">{err[k]}</p>}
    </div>
  );
  if (status === 'ok') return <div className="card p-10 text-center"><CheckCircle2 className="mx-auto size-14 text-heading" /><h3 className="mt-5 text-2xl font-extrabold">Message received</h3><p className="mt-2 text-body">Thank you — our team will reply to {d.email}.</p></div>;
  return (
    <form onSubmit={submit} noValidate className="card space-y-5 p-6 shadow-lift sm:p-10">
      <h2 className="text-3xl font-extrabold">Send us a message</h2>
      <div className="grid gap-5 sm:grid-cols-2">{field('name', 'Name', 'text', true, 'name')}{field('email', 'Email', 'email', true, 'email')}</div>
      <div className="grid gap-5 sm:grid-cols-2">{field('phone', 'Phone', 'tel', false, 'tel')}{field('subject', 'Subject')}</div>
      {field('message', 'Message', 'textarea', true)}
      {status === 'unavailable' && (
        <div className="rounded-3xl border border-amber-300 bg-amber-50 p-4 text-amber-900">
          <p className="flex items-center gap-2 font-semibold"><AlertTriangle className="size-5" />Online sending isn't connected on this deployment yet.</p>
          <p className="mt-1 text-sm">Your message has <strong>not</strong> been sent. <a href={mailto} className="font-semibold underline">Send it by email instead</a> — it's pre-filled.</p>
        </div>
      )}
      {status === 'error' && <p className="rounded-2xl bg-red-50 p-4 text-red-700">Something went wrong. Please try again or email {company.email}.</p>}
      <button disabled={status === 'sending'} className="inline-flex min-h-12 items-center gap-2 rounded-full btn-logo px-7 font-semibold text-white shadow-glow transition hover:-translate-y-0.5 disabled:opacity-60">
        {status === 'sending' ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}Send message
      </button>
    </form>
  );
}

// Map projection for the office map (lon/lat → SVG box 800×520). Matches the coastline in officeMapLand.js.
const PX = ([lon, lat]) => [20 + (lon - 66) * 19, 10 + (32 - lat) * 18.18];
// Where each office label sits next to its pin.
const LABEL = { mumbai: 'below', delhi: 'right', chennai: 'right', thailand: 'above' };
const BADGE = { 'Our Location': 'Head office', 'Overseas Branches': 'Overseas', Branches: 'Branch' };

// Shipping lanes drawn on the map (all start or end at a Shipal office).
const LANES = [
  { id: 'sea-chennai', kind: 'sea', to: 'chennai', d: 'M151,246 C128,300 150,404 206,452 S292,514 342,470 S320,392 289,362', dur: 14 },
  { id: 'sea-west', kind: 'sea', d: 'M151,244 C110,252 60,238 -30,222', dur: 11, note: 'To Middle East & Europe', nx: 24, ny: 206 },
  { id: 'sea-east', kind: 'sea', d: 'M289,362 C380,420 540,468 640,522', dur: 13, note: 'To Singapore & Far East', nx: 410, ny: 500 },
  { id: 'air-delhi', kind: 'air', to: 'delhi', d: 'M151,244 Q140,140 236,72', dur: 6 },
  { id: 'air-bkk', kind: 'air', to: 'thailand', d: 'M151,244 Q400,120 651,349', dur: 9 },
];

const SHIP = 'M-11,-4 L6,-4 L12,0 L6,4 L-11,4 Z';
const PLANE = 'M11,0 L-1,-1.7 L-5,-8.5 L-7.5,-8.5 L-4.5,-1.7 L-8.5,-1.5 L-10.5,-4.5 L-12,-4.5 L-11,0 L-12,4.5 L-10.5,4.5 L-8.5,1.5 L-4.5,1.7 L-7.5,8.5 L-5,8.5 L-1,1.7 Z';

function Mover({ lane, delay }) {
  const sea = lane.kind === 'sea';
  return (
    <g>
      <animateMotion dur={`${lane.dur}s`} begin={`${delay}s`} repeatCount="indefinite" rotate="auto" path={lane.d} />
      {sea ? (
        <>
          <path d="M-11,0 L-26,-5 M-11,0 L-26,5" stroke="rgba(255,255,255,.35)" strokeWidth="1.2" fill="none" />
          <path d={SHIP} fill="#fff" />
          <rect x="-8" y="-2.4" width="4" height="4.8" rx=".6" fill="#08a8e4" />
          <rect x="-3" y="-2.4" width="4" height="4.8" rx=".6" fill="#3c4183" />
          <rect x="2" y="-2.4" width="2.6" height="4.8" rx=".6" fill="#08a8e4" />
        </>
      ) : (
        <path d={PLANE} fill="#fff" stroke="#08a8e4" strokeWidth=".6" />
      )}
    </g>
  );
}

function Compass({ x, y }) {
  return (
    <g transform={`translate(${x},${y})`} opacity=".8">
      <circle r="30" fill="rgba(7,26,64,.6)" stroke="rgba(255,255,255,.2)" />
      <circle r="22" fill="none" stroke="rgba(255,255,255,.12)" strokeDasharray="2 4" />
      <g>
        <animateTransform attributeName="transform" type="rotate" values="-6;6;-6" dur="8s" repeatCount="indefinite" />
        <path d="M0,-24 L5,0 L0,24 L-5,0 Z" fill="rgba(255,255,255,.25)" />
        <path d="M0,-24 L5,0 L-5,0 Z" fill="#5fd0ff" />
        <path d="M-24,0 L0,-4 L24,0 L0,4 Z" fill="rgba(255,255,255,.18)" />
      </g>
      <text y="-34" textAnchor="middle" fontSize="11" fontWeight="700" fill="#5fd0ff">N</text>
    </g>
  );
}

function OfficeNetwork({ sel, setSel }) {
  const hq = offices.find((o) => o.primary) || offices[0];
  const [hx, hy] = PX(hq.coords);
  const lats = [10, 15, 20, 25, 30], lons = [70, 75, 80, 85, 90, 95, 100, 105];
  return (
    <svg viewBox="0 0 800 520" className="h-full w-full" style={{ overflow: 'visible' }} role="img" aria-label="Map of Shipal offices and shipping lanes across India and Thailand">
      <defs>
        <pattern id="ofc-waves" width="46" height="22" patternUnits="userSpaceOnUse">
          <path d="M0,11 q5.75,-5 11.5,0 t11.5,0 t11.5,0 t11.5,0" fill="none" stroke="rgba(95,208,255,.08)" strokeWidth="1.2" />
          <animateTransform attributeName="patternTransform" type="translate" from="0 0" to="46 0" dur="6s" repeatCount="indefinite" />
        </pattern>
        <pattern id="ofc-land-dots" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="1.25" fill="rgba(140,200,255,.42)" /></pattern>
        <radialGradient id="ofc-glow"><stop offset="0" stopColor="#08a8e4" stopOpacity=".5" /><stop offset="1" stopColor="#08a8e4" stopOpacity="0" /></radialGradient>
        <linearGradient id="ofc-sweep" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5fd0ff" stopOpacity="0" /><stop offset="1" stopColor="#5fd0ff" stopOpacity=".35" /></linearGradient>
        <linearGradient id="ofc-sea" x1="0" x2="1"><stop offset="0" stopColor="#5fd0ff" /><stop offset="1" stopColor="#ffffff" /></linearGradient>
        <clipPath id="ofc-land"><path d={LAND} /></clipPath>
      </defs>

      {/* ocean */}
      <rect x="-400" y="-400" width="1600" height="1320" fill="#061838" />
      <rect x="-400" y="-400" width="1600" height="1320" fill="url(#ofc-waves)" />
      {/* nautical grid */}
      <g stroke="rgba(255,255,255,.06)" strokeWidth="1">
        {lats.map((l) => { const y = PX([66, l])[1]; return <line key={`la${l}`} x1="-400" x2="1200" y1={y} y2={y} />; })}
        {lons.map((l) => { const x = PX([l, 0])[0]; return <line key={`lo${l}`} y1="-400" y2="920" x1={x} x2={x} />; })}
      </g>
      <g fontSize="10" fill="rgba(255,255,255,.35)" fontWeight="600">
        {lats.map((l) => <text key={`tl${l}`} x="786" y={PX([66, l])[1] - 4} textAnchor="end">{l}°N</text>)}
        {lons.map((l) => <text key={`tn${l}`} x={PX([l, 0])[0] + 4} y="512">{l}°E</text>)}
      </g>

      {/* land: dotted, with a soft coastline */}
      <path d={LAND} fill="#0d2552" />
      <rect x="-400" y="-400" width="1600" height="1320" fill="url(#ofc-land-dots)" clipPath="url(#ofc-land)" />
      <path d={LAND} fill="none" stroke="rgba(95,208,255,.28)" strokeWidth="1" />

      {/* head-office glow and radar sweep */}
      <circle cx={hx} cy={hy} r="170" fill="url(#ofc-glow)" />
      {[55, 100, 145].map((r, i) => (
        <circle key={r} cx={hx} cy={hy} r={r} fill="none" stroke="rgba(255,255,255,.12)" strokeDasharray="3 7">
          <animateTransform attributeName="transform" type="rotate" from={`0 ${hx} ${hy}`} to={`${i % 2 ? -360 : 360} ${hx} ${hy}`} dur={`${40 + i * 15}s`} repeatCount="indefinite" />
        </circle>
      ))}
      <path d={`M${hx},${hy} L${hx + 145},${hy} A145,145 0 0,0 ${hx + 145 * Math.cos(-0.6)},${hy + 145 * Math.sin(-0.6)} Z`} fill="url(#ofc-sweep)">
        <animateTransform attributeName="transform" type="rotate" from={`0 ${hx} ${hy}`} to={`360 ${hx} ${hy}`} dur="7s" repeatCount="indefinite" />
      </path>

      {/* shipping lanes + moving ships and planes */}
      {LANES.map((l, i) => {
        const on = l.to && sel === l.to;
        const sea = l.kind === 'sea';
        return (
          <g key={l.id}>
            <motion.path d={l.d} fill="none" stroke={sea ? 'url(#ofc-sea)' : '#ffffff'} strokeWidth={on ? 2.8 : sea ? 1.8 : 1.4}
              strokeOpacity={on ? 1 : sea ? 0.6 : 0.45} strokeDasharray={sea ? '7 6' : '2 6'} strokeLinecap="round"
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, delay: 0.3 + i * 0.2, ease: [0.22, 1, 0.36, 1] }} />
            <Mover lane={l} delay={-i * 1.7} />
            {l.note && <text x={l.nx} y={l.ny} fontSize="11" fontWeight="600" fill="rgba(255,255,255,.55)" letterSpacing=".04em">{l.note} →</text>}
          </g>
        );
      })}

      {/* office pins */}
      {offices.map((o) => {
        const [x, y] = PX(o.coords);
        const on = sel === o.id;
        const pos = LABEL[o.id] || (x < 560 ? 'right' : 'left');
        const W = 178, H = 52;
        const lx = pos === 'right' ? x + 18 : pos === 'left' ? x - 18 - W : x - W / 2;
        const ly = pos === 'below' ? y + 20 : pos === 'above' ? y - 20 - H : y - H / 2;
        return (
          <g key={o.id} onClick={() => setSel(o.id)} className="cursor-pointer" role="button" aria-label={o.title}>
            <circle cx={x} cy={y} r="10" fill="#08a8e4" opacity=".35"><animate attributeName="r" values="9;30;9" dur="2.6s" repeatCount="indefinite" /><animate attributeName="opacity" values=".55;0;.55" dur="2.6s" repeatCount="indefinite" /></circle>
            <circle cx={x} cy={y} r={on ? 12 : 8} fill={on ? '#fff' : '#08a8e4'} stroke="#fff" strokeWidth="3" style={{ transition: 'all .3s' }} />
            <g transform={`translate(${lx},${ly})`}>
              <rect width={W} height={H} rx="14" fill={on ? '#fff' : 'rgba(10,29,71,.9)'} stroke={on ? '#fff' : 'rgba(255,255,255,.25)'} style={{ transition: 'all .3s' }} />
              <text x="16" y="22" fontSize="16" fontWeight="700" fill={on ? '#1e2358' : '#fff'}>{o.city === 'Noida' ? 'Delhi-NCR' : o.city}</text>
              <text x="16" y="40" fontSize="12.5" fill={on ? '#0a8fd0' : 'rgba(255,255,255,.7)'}>{BADGE[o.group]} · {o.country}</text>
            </g>
          </g>
        );
      })}

      {/* legend + compass */}
      <g transform="translate(18,18)">
        <rect width="196" height="34" rx="17" fill="rgba(7,26,64,.85)" stroke="rgba(255,255,255,.18)" />
        <g transform="translate(26,17)"><path d={SHIP} transform="scale(.8)" fill="#fff" /></g>
        <text x="42" y="21.5" fontSize="12" fontWeight="600" fill="#fff">Sea route</text>
        <g transform="translate(122,17)"><path d={PLANE} transform="scale(.75)" fill="#fff" /></g>
        <text x="136" y="21.5" fontSize="12" fontWeight="600" fill="#fff">Air route</text>
      </g>
      <Compass x={62} y={440} />
    </svg>
  );
}

function OfficeCard({ o, on, onClick, i }) {
  const dir = o.map ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(o.map)}` : null;
  return (
    <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 * i, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      onClick={onClick} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && onClick()} aria-pressed={on}
      className={`group relative cursor-pointer rounded-2xl p-[1.5px] transition-all duration-500 ${on ? 'bg-gradient-to-br from-sky via-white/60 to-sky-600 shadow-[0_20px_50px_-20px_rgba(8,168,228,.8)]' : 'bg-white/10 hover:bg-white/25'}`}>
      <div className={`rounded-[15px] p-5 transition-colors duration-500 ${on ? 'bg-[#0b2152]' : 'bg-[#0a1d47]/80'}`}>
        <div className="flex items-start gap-4">
          <span className={`grid size-11 shrink-0 place-items-center rounded-xl transition ${on ? 'bg-gradient-to-br from-sky to-[#2f72c0] text-white' : 'bg-white/10 text-sky'}`}><MapPin className="size-5" /></span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-lg font-bold text-white">{o.title}</h3>
              <span className={`rounded-full px-2.5 py-0.5 text-[12px] font-bold uppercase tracking-wider ${o.primary ? 'bg-sky text-white' : 'bg-white/10 text-sky'}`}>{BADGE[o.group]}</span>
            </div>
            <p className="mt-1.5 text-[16px] leading-relaxed text-white/70">{o.lines.join(' ')}</p>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }} className="overflow-hidden">
                  <div className="flex flex-wrap gap-2 pt-4">
                    {o.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} onClick={(e) => e.stopPropagation()} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-sm font-semibold text-white ring-1 ring-white/15 transition hover:bg-sky"><Phone className="size-3.5" />{p.display}</a>)}
                    {dir && <a href={dir} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-navy transition hover:bg-sky hover:text-white"><Navigation className="size-3.5" />Directions</a>}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ---------- Contact hero ----------
   Text on the left; on the right a "Mumbai office" card with a live IST clock, an open / closed
   badge (Mon–Sat 9:45 AM – 6:30 PM), one-tap Call / WhatsApp / Email and the office cities. */
function useIST() {
  const get = () => {
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).formatToParts(new Date());
    const v = Object.fromEntries(parts.map((x) => [x.type, x.value]));
    return { day: v.weekday, h: +v.hour % 24, m: +v.minute, s: +v.second }
  };
  const [t, setT] = useState(get);
  useEffect(() => { const id = setInterval(() => setT(get()), 1000); return () => clearInterval(id) }, []);
  return t;
}

// Which visual the Contact hero shows on the right: 'envelope' (opening letter) or 'clock' (live office clock card).
const CONTACT_STYLE = 'envelope'

/* "Envelope" hero visual: an envelope whose flap opens and a letter slides up carrying the
   contact details, with a Shipal postage stamp and a postmark showing today's date. */
function ContactEnvelope({ hq, wa }) {
  const today = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', day: '2-digit', month: 'short', year: 'numeric' }).format(new Date()).toUpperCase();
  const rows = [
    [Mail, 'Email', company.email, `mailto:${company.email}`],
    [Phone, 'Call', hq.phones[0].display, `tel:${hq.phones[0].tel}`],
    [WhatsAppIcon, 'WhatsApp', hq.phones[0].display, wa],
  ];
  return (
    <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.3, ease }}
      className="relative mx-auto h-[540px] w-full max-w-[520px] lg:ml-auto lg:mr-0">
      <div aria-hidden className="absolute inset-x-0 bottom-0 top-24 -z-10 rounded-[2.4rem] bg-gradient-to-br from-sky/25 via-transparent to-navy/25 blur-2xl" />

      {/* envelope back + open flap (behind the letter) */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[230px] rounded-[1.75rem] bg-gradient-to-br from-[#0a1f4d] via-navy to-[#2f4fa3] shadow-[0_40px_80px_-35px_rgba(8,26,61,.7)]" />
      <motion.div aria-hidden initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 0.8, delay: 0.6, ease }}
        style={{ transformOrigin: 'bottom', clipPath: 'polygon(0 100%, 50% 0, 100% 100%)' }}
        className="absolute inset-x-0 bottom-[214px] h-[120px] bg-gradient-to-t from-navy to-[#3a5bb8]" />

      {/* letter */}
      <motion.div initial={{ y: 200, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.1, delay: 1, ease }}
        className="absolute inset-x-6 bottom-[60px] top-0 rounded-2xl bg-white p-5 shadow-[0_25px_50px_-25px_rgba(8,26,61,.55)] ring-1 ring-navy/10 sm:inset-x-9 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sky-600">Dear shipper,</span>
            <p className="mt-1 font-display text-lg font-bold leading-snug text-navy">Write to us — we reply within one working day.</p>
          </div>
          <div className="shrink-0 rotate-6 rounded-sm border-2 border-dashed border-navy/30 bg-white p-1 shadow-md">
            <div className="grid h-16 w-14 place-items-center rounded-[2px] bg-gradient-to-br from-navy to-[#2f4fa3] text-center text-white">
              <span><Ship size={18} className="mx-auto" /><span className="mt-1 block text-[8px] font-bold tracking-widest">SHIPAL</span><span className="block text-[7px] tracking-wider text-sky">MUMBAI</span></span>
            </div>
          </div>
        </div>
        <ul className="mt-4 space-y-2">
          {rows.map(([I, l, v, href], i) => (
            <motion.li key={l} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.7 + i * 0.12, duration: 0.5, ease }}>
              <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-xl bg-[#f4f7fc] px-3 py-2.5 ring-1 ring-navy/5 transition hover:bg-navy">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white text-navy shadow-sm">{I === WhatsAppIcon ? <WhatsAppIcon className="size-4" /> : <I size={16} />}</span>
                <span className="min-w-0">
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate group-hover:text-white/70">{l}</span>
                  <span className="block truncate text-sm font-bold text-navy group-hover:text-white">{v}</span>
                </span>
                <ArrowRightIcon />
              </a>
            </motion.li>
          ))}
        </ul>
      </motion.div>

      {/* envelope front pocket */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[230px] overflow-hidden rounded-b-[1.75rem] [clip-path:polygon(0_0,50%_48%,100%_0,100%_100%,0_100%)]">
        <div className="absolute inset-0 bg-gradient-to-br from-[#26449a] via-navy to-[#0a1f4d]" />
        <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(rgba(255,255,255,.3)_1px,transparent_1px)] [background-size:14px_14px]" />
      </div>

      {/* address + postmark */}
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white sm:p-6">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-sky">To · Corporate Office</span>
          <p className="mt-1 text-sm font-semibold leading-snug">509, Nirma Plaza, Marol<br />Andheri East, Mumbai 400059</p>
        </div>
        <motion.div initial={{ opacity: 0, scale: 1.5, rotate: -30 }} animate={{ opacity: 1, scale: 1, rotate: -12 }} transition={{ delay: 2.2, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
          className="grid size-20 shrink-0 place-items-center rounded-full border-2 border-dashed border-sky/70 text-center text-sky">
          <span className="text-[9px] font-bold leading-tight tracking-wider">SHIPAL<br /><span className="text-[8px] text-white/80">{today}</span><br />MUMBAI</span>
        </motion.div>
      </div>
    </motion.div>
  );
}

function ArrowRightIcon() {
  return <svg viewBox="0 0 24 24" className="ml-auto size-4 shrink-0 text-navy/40 transition group-hover:translate-x-0.5 group-hover:text-white" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
}

function OfficeClockCard({ t, open, hq, wa, cities, h12, pad, hr, mn, sc }) {
  return (
        <motion.div
          initial={{ opacity: 0, y: 40, rotateX: 12 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1.1, delay: 0.35, ease }}
          style={{ transformPerspective: 1200 }}
          className="relative mx-auto w-full max-w-[520px] lg:ml-auto lg:mr-0"
        >
          <div aria-hidden className="absolute -inset-4 -z-10 rounded-[2.4rem] bg-gradient-to-br from-sky/30 via-transparent to-navy/25 blur-2xl" />
          <div className="overflow-hidden rounded-[1.75rem] bg-white shadow-[0_40px_80px_-35px_rgba(8,26,61,.6)] ring-1 ring-navy/10">
            {/* top: clock */}
            <div className="relative flex items-center gap-5 overflow-hidden bg-gradient-to-br from-[#0a1f4d] via-navy to-[#2f4fa3] p-6 text-white">
              <div aria-hidden className="absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(255,255,255,.25)_1px,transparent_1px)] [background-size:16px_16px]" />
              <svg viewBox="0 0 100 100" className="relative size-24 shrink-0 sm:size-28" aria-hidden>
                <circle cx="50" cy="50" r="46" fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.35)" strokeWidth="2" />
                {Array.from({ length: 12 }).map((_, i) => (
                  <line key={i} x1="50" y1="8" x2="50" y2={i % 3 ? 12 : 15} stroke="#fff" strokeOpacity={i % 3 ? 0.5 : 0.9} strokeWidth={i % 3 ? 1.5 : 2.5} strokeLinecap="round" transform={`rotate(${i * 30} 50 50)`} />
                ))}
                <line x1="50" y1="50" x2="50" y2="28" stroke="#fff" strokeWidth="4" strokeLinecap="round" transform={`rotate(${hr} 50 50)`} />
                <line x1="50" y1="50" x2="50" y2="18" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" transform={`rotate(${mn} 50 50)`} />
                <line x1="50" y1="56" x2="50" y2="14" stroke="#38bdf8" strokeWidth="1.4" strokeLinecap="round" transform={`rotate(${sc} 50 50)`} />
                <circle cx="50" cy="50" r="3.5" fill="#38bdf8" />
              </svg>
              <div className="relative">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sky">Mumbai · IST</span>
                <div className="mt-1 font-display text-[clamp(2rem,3.4vw,2.6rem)] font-bold leading-none tabular-nums">{pad(h12)}:{pad(t.m)}<span className="ml-1.5 text-base font-semibold text-white/70">{t.h < 12 ? 'AM' : 'PM'}</span></div>
                <span className={`mt-3 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold ring-1 ${open ? 'bg-emerald-400/15 text-emerald-300 ring-emerald-300/40' : 'bg-amber-400/15 text-amber-200 ring-amber-300/40'}`}>
                  <span className={`size-1.5 rounded-full ${open ? 'bg-emerald-400' : 'bg-amber-400'}`} />{open ? 'Office open now' : 'Office closed now'}
                </span>
              </div>
            </div>

            {/* hours */}
            <div className="flex items-center justify-between gap-3 border-b border-navy/10 px-6 py-4 text-sm">
              <span className="flex items-center gap-2 font-semibold text-navy"><Clock size={16} className="text-sky-600" /> Mon – Sat</span>
              <span className="font-semibold text-navy/80">9:45 AM – 6:30 PM</span>
            </div>

            {/* quick actions */}
            <div className="grid grid-cols-3 gap-2 p-4">
              {[
                [Phone, 'Call', `tel:${hq.phones[0].tel}`, 'from-navy to-[#2f4fa3]'],
                [WhatsAppIcon, 'WhatsApp', wa, 'from-[#25D366] to-[#128C7E]'],
                [Mail, 'Email', `mailto:${company.email}`, 'from-sky-600 to-sky'],
              ].map(([I, l, href, g], i) => (
                <motion.a key={l} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 + i * 0.1, duration: 0.5, ease }}
                  className="group flex flex-col items-center gap-2 rounded-2xl bg-[#f4f7fc] px-2 py-4 text-sm font-semibold text-navy ring-1 ring-navy/5 transition hover:-translate-y-1 hover:bg-white hover:shadow-[0_16px_30px_-18px_rgba(8,26,61,.5)]">
                  <span className={`grid size-11 place-items-center rounded-xl bg-gradient-to-br ${g} text-white shadow-md transition group-hover:scale-110`}>{I === WhatsAppIcon ? <WhatsAppIcon className="size-5" /> : <I size={19} />}</span>
                  {l}
                </motion.a>
              ))}
            </div>

            {/* offices */}
            <div className="flex flex-wrap items-center gap-2 border-t border-navy/10 bg-[#f8fafd] px-6 py-4">
              <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate">Offices</span>
              {cities.map((c, i) => (
                <motion.span key={c} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.2 + i * 0.08 }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-navy ring-1 ring-navy/10">
                  <MapPin size={12} className="text-sky-600" />{c}
                </motion.span>
              ))}
            </div>
          </div>

          {/* floating paper plane */}
          <motion.div aria-hidden initial={{ opacity: 0, x: -30, y: 20 }} animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
            transition={{ opacity: { delay: 1.4, duration: 0.6 }, x: { delay: 1.4, duration: 0.8, ease }, y: { delay: 2, duration: 3.5, repeat: Infinity, ease: 'easeInOut' } }}
            className="absolute -left-5 -top-5 grid size-14 place-items-center rounded-2xl bg-white text-sky-600 shadow-[0_20px_40px_-15px_rgba(8,26,61,.5)] ring-1 ring-navy/10 sm:-left-8">
            <Send size={22} className="-rotate-12" />
          </motion.div>
        </motion.div>
  );
}

function ContactHero({ crumbs }) {
  const t = useIST();
  const mins = t.h * 60 + t.m;
  const open = t.day !== 'Sun' && mins >= 9 * 60 + 45 && mins < 18 * 60 + 30;
  const hq = offices.find((o) => o.primary) || offices[0];
  const wa = `https://wa.me/${company.whatsapp}`;
  const cities = [...new Set(offices.map((o) => (o.id === 'delhi' ? 'Delhi-NCR' : o.city)))];
  const h12 = ((t.h + 11) % 12) + 1;
  const pad = (n) => String(n).padStart(2, '0');
  // analog clock hands
  const hr = ((t.h % 12) + t.m / 60) * 30, mn = (t.m + t.s / 60) * 6, sc = t.s * 6;

  return (
    <section className="relative isolate overflow-hidden pb-4 pt-28 sm:pt-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black_60%,transparent)]">
        <div className="absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-sky/15 blur-[120px]" />
        <div className="absolute -left-40 top-40 h-[420px] w-[420px] rounded-full bg-navy/10 blur-[120px]" />
        <div className="dotgrid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
      </div>

      <div className="wrap grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        {/* LEFT */}
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-sm font-semibold text-navy shadow-[0_10px_30px_-15px_rgba(8,26,61,.45)] ring-1 ring-navy/10">
              <span className="rounded-full bg-gradient-to-r from-navy to-[#2f4fa3] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-white">Contact us</span>
              <span className="relative flex size-2"><span className={`absolute inline-flex size-full animate-ping rounded-full opacity-75 ${open ? 'bg-emerald-400' : 'bg-amber-400'}`} /><span className={`relative inline-flex size-2 rounded-full ${open ? 'bg-emerald-500' : 'bg-amber-500'}`} /></span>
              {open ? 'We’re open now' : 'We’ll reply next working day'}
            </span>
          </Reveal>
          <MaskHeading as="h1" immediate delay={0.3} className="mt-7 font-display text-[clamp(2.4rem,4.6vw,4.8rem)] font-extrabold leading-[1.02] tracking-[-0.02em] text-navy"
            lines={['Let’s talk', <span key="b" className="bg-gradient-to-r from-[#2f4fa3] via-sky-600 to-sky bg-clip-text text-transparent">freight.</span>]} />
          <Reveal delay={0.5}>
            <p className="mt-8 max-w-xl border-l-[3px] border-sky pl-5 text-[clamp(17px,1.35vw,20px)] leading-relaxed text-navy/75">
              We're here to help! Get in touch with one of our offices below.
            </p>
          </Reveal>
          <Reveal delay={0.6} className="mt-8 flex flex-wrap gap-3 max-sm:[&_a]:px-5">
            <Button to="/quote">Get a quote</Button>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-navy ring-1 ring-navy/15 transition hover:bg-[#25D366] hover:text-white hover:ring-[#25D366]">
              <WhatsAppIcon className="size-5" /> WhatsApp us
            </a>
          </Reveal>
          <Reveal delay={0.7} className="mt-8 flex items-center gap-4 text-sm text-slate">
            <span className="grid size-10 place-items-center rounded-xl bg-navy/5 text-navy ring-1 ring-navy/10"><MapPin size={18} /></span>
            <span><b className="font-semibold text-navy">509, Nirma Plaza, Marol</b><br />Andheri East, Mumbai 400059</span>
          </Reveal>
        </div>

        {CONTACT_STYLE === 'envelope' ? <ContactEnvelope hq={hq} wa={wa} /> : <OfficeClockCard t={t} open={open} hq={hq} wa={wa} cities={cities} h12={h12} pad={pad} hr={hr} mn={mn} sc={sc} />}
      </div>
    </section>
  );
}

export default function Contact() {
  const crumbs = [{ label: 'Contact Us', to: '/contact' }];
  const [sel, setSel] = useState(offices[0].id);
  const [view, setView] = useState('network');
  const office = offices.find((o) => o.id === sel);
  const hq = offices[0];
  // Google Maps is shown only for the Mumbai corporate office.
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(hq.map)}&output=embed`;
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hq.map)}`;
  const shown = view === 'map' ? hq : office;
  const pick = (o) => { setSel(o.id); if (!o.map) setView('network'); };
  const countries = new Set(offices.map((o) => o.country)).size;

  return (
    <>
      <Seo title="Contact Us – Shipal Offices in Mumbai, Delhi-NCR, Chennai & Bangkok" description="Contact Shipal Line India Pvt Ltd. Corporate Office: 509, Nirma Plaza, Marol, Andheri East, Mumbai 400059. Email importgroup@shipal.in, Mobile +91 9833858509." path="/contact"
        jsonLd={[breadcrumbLd([{ label: 'Home', to: '/' }, ...crumbs]), { '@context': 'https://schema.org', '@type': 'LocalBusiness', '@id': `${SITE}/#mumbai`, name: 'Shipal Line India Pvt Ltd – Corporate Office', parentOrganization: { '@id': `${SITE}/#org` }, email: company.email, telephone: '+91-9833858509',
          address: { '@type': 'PostalAddress', streetAddress: '509, Nirma Plaza, Makwana Road, Marol, Near Marol Metro, Andheri East', addressLocality: 'Mumbai', postalCode: '400059', addressRegion: 'Maharashtra', addressCountry: 'IN' },
          openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:45', closes: '18:30' }] }]} />
      <ContactHero crumbs={crumbs} />

      {/* ---------- quick contact cards ---------- */}
      <section className="pt-14">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger(0.1)} className="wrap grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [Mail, 'Email us', <a href={`mailto:${company.email}`} className="break-all hover:text-sky-600">{company.email}</a>, 'Reply within one working day'],
            [Phone, 'Call us', <a href={`tel:${hq.phones[0].tel}`} className="hover:text-sky-600">{hq.phones[0].display}</a>, 'Mon – Sat, 9:45 AM – 6:30 PM'],
            [WhatsAppIcon, 'WhatsApp', <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:text-sky-600">{company.whatsappDisplay}</a>, 'Chat with our team'],
            [Clock, 'Working hours', <span>Mon – Sat · 9:45 AM – 6:30 PM</span>, 'Sunday closed'],
          ].map(([I, t, v, sub]) => (
            <motion.div key={t} variants={fadeUp}><Tilt>
              <div className="group relative h-full overflow-hidden rounded-[24px] border-2 border-[#0a1d5c] bg-gradient-to-b from-white to-[#eef6ff] p-6 shadow-[0_18px_40px_-20px_rgba(10,29,92,.55)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_55px_-20px_rgba(10,29,92,.75)]">
                {/* varchi navy patti */}
                <span aria-hidden className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#0a1d5c] via-sky to-[#0a1d5c]" />
                <span className="relative grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-[#0a1d5c] to-sky-600 text-white shadow-glow transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"><I className="size-5" /></span>
                <h2 className="relative mt-5 text-sm font-semibold uppercase tracking-[0.14em] text-slate">{t}</h2>
                <div className="relative mt-1 font-display text-lg font-bold text-[#0a1d5c]">{v}</div>
                <p className="relative mt-1 text-sm text-muted">{sub}</p>
              </div>
            </Tilt></motion.div>
          ))}
        </motion.div>
      </section>

      {/* ---------- Our offices: navy band with an animated office network ---------- */}
      <section className="sec">
        <div className="wrap">
          <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-[#061a3d] via-navy-900 to-[#0b3a78] p-5 text-white shadow-[0_60px_120px_-60px_rgba(8,26,61,.9)] sm:p-10">
            <div aria-hidden className="pointer-events-none absolute -left-32 -top-32 size-96 rounded-full bg-sky/20 blur-[120px]" />
            <div className="relative flex flex-wrap items-end justify-between gap-6">
              <div>
                <Reveal><span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-sky ring-1 ring-white/15"><span className="size-2 animate-pulse rounded-full bg-sky" />Find us on the map</span></Reveal>
                <Reveal delay={0.1}><h2 className="mt-4 font-display text-4xl font-bold text-white sm:text-5xl lg:text-6xl">Our <span className="bg-gradient-to-r from-sky to-[#7fdcff] bg-clip-text text-transparent">offices</span></h2></Reveal>
              </div>
              <Reveal delay={0.2} className="flex gap-3">
                {[[offices.length, 'Offices'], [countries, 'Countries'], ['6', 'Days a week']].map(([n, l]) => (
                  <div key={l} className="rounded-2xl bg-white/[0.07] px-5 py-3 text-center ring-1 ring-white/10"><p className="font-display text-3xl font-bold text-white">{n}</p><p className="text-xs uppercase tracking-wider text-white/60">{l}</p></div>
                ))}
              </Reveal>
            </div>

            <div className="relative mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="space-y-3">
                {offices.map((o, i) => <OfficeCard key={o.id} o={o} i={i} on={sel === o.id} onClick={() => pick(o)} />)}
              </div>
              <div className="relative order-first flex min-h-[380px] flex-col overflow-hidden rounded-[28px] bg-[#071a40] ring-1 ring-white/10 sm:min-h-[460px] lg:order-none lg:min-h-0">
                <div className="absolute right-3 top-3 z-10 flex gap-1 rounded-full bg-white/10 p-1 ring-1 ring-white/15 backdrop-blur">
                  {[['network', 'Network'], ['map', 'Google Map']].map(([v, l]) => (
                    <button key={v} type="button" onClick={() => { setView(v); if (v === 'map') setSel(hq.id); }} className={`relative rounded-full px-4 py-1.5 text-sm font-semibold transition ${view === v ? 'text-navy' : 'text-white/80 hover:text-white'}`}>
                      {view === v && <motion.span layoutId="ofc-view" className="absolute inset-0 rounded-full bg-white" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                      <span className="relative">{l}</span>
                    </button>
                  ))}
                </div>
                <div className="relative flex-1">
                  <AnimatePresence mode="wait">
                    {view === 'network' ? (
                      <motion.div key="net" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="absolute inset-0 grid place-items-center p-2 pt-12">
                        <OfficeNetwork sel={sel} setSel={setSel} />
                      </motion.div>
                    ) : (
                      <motion.iframe key="map-hq" title={`Map – ${hq.title}`} src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease }} className="absolute inset-0 h-full w-full border-0" />
                    )}
                  </AnimatePresence>
                </div>
                <div className="relative flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-white/[0.04] px-5 py-4">
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wider text-sky">{BADGE[shown.group]}</p>
                    <p className="truncate font-display text-lg font-bold text-white">{shown.title}</p>
                  </div>
                  {shown.map && <a href={mapLink} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-navy transition hover:bg-sky hover:text-white"><ExternalLink className="size-4" />Open in Google Maps</a>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec !pt-0">
        <div className="wrap grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <SectionHead kicker={company.upperName} title="We'd love to hear from *you*" text="For freight quotations, please use our Shipment Enquiry Form so we receive all details at once." />
            <Reveal><p className="mt-6 text-sm leading-relaxed text-muted">{company.description}<br />CIN: {company.cin}</p></Reveal>
          </div>
          <Reveal><ContactForm /></Reveal>
        </div>
      </section>
    </>
  );
}