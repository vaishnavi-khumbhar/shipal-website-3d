import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, Clock, MapPin, ExternalLink, Loader2, Send, CheckCircle2, AlertTriangle, Navigation } from 'lucide-react';
import { company, offices } from '../data/content.js';
import { LAND } from '../data/officeMapLand.js';
import { api, ApiUnavailable } from '../lib/api';
import { Seo, Tilt, PageHero, Reveal, SectionHead, breadcrumbLd, SITE, fadeUp, stagger, ease } from '../components/ui';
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
      <PageHero title="Contact *Us*" text="We're here to help! Get in touch with one of our offices below." crumbs={crumbs} />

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