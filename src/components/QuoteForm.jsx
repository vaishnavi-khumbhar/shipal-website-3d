// Shipment Enquiry Form — every field from shipal.in/quote, in a guided 4-step flow.
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Ship, Plane, Truck, FileCheck2, Warehouse, ArrowLeft, ArrowRight, Check, Loader2, Sparkles, Mail, Copy, AlertTriangle, PartyPopper } from 'lucide-react';
import { api, ApiUnavailable } from '../lib/api';
import { saveDraft, loadDraft, markDone } from '../lib/enquiry';
import { company } from '../data/content.js';
import { ease } from './ui';

const modes = [
  { v: 'sea', label: 'By Sea', icon: Ship },
  { v: 'air', label: 'By Air', icon: Plane },
  { v: 'road', label: 'By Road', icon: Truck },
  { v: 'customs', label: 'Custom Clearance', icon: FileCheck2 },
  { v: 'warehousing', label: 'Warehousing', icon: Warehouse },
];
const alias = { 'ocean-freight': 'sea', ocean: 'sea', 'air-freight': 'air', 'road-transport': 'road', 'customs-clearance': 'customs', reefer: 'sea' };
const containerTypes = ['20" GP', '20" RF', '40" GP', '40" HC', '40" RF', '20" Open Top', '20" FR'];
const steps = ['Shipment', 'Cargo', 'Your details', 'Review & send'];
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phoneRe = /^[+()\d\s-]{7,18}$/;

function Field({ k, label, type = 'text', ph, opts, req, full, auto, hint, d, set, err }) {
  return (
    <div className={full ? 'sm:col-span-2' : ''}>
      <label htmlFor={`q-${k}`} className="label">{label}{req && <span className="text-brand">&nbsp;*</span>}</label>
      {type === 'select' ? (
        <select id={`q-${k}`} value={d[k] || ''} onChange={set(k)} className={`field ${err[k] ? 'field-error' : ''}`} aria-invalid={!!err[k]}>
          <option value="" disabled>Select</option>
          {opts.map((o) => <option key={o}>{o}</option>)}
        </select>
      ) : type === 'textarea' ? (
        <textarea id={`q-${k}`} rows={4} value={d[k] || ''} onChange={set(k)} placeholder={ph} className="field resize-y" />
      ) : (
        <input id={`q-${k}`} type={type} inputMode={type === 'number' ? 'decimal' : undefined} min={type === 'number' ? 0 : undefined} step="any" autoComplete={auto} value={d[k] || ''} onChange={set(k)} placeholder={ph} className={`field ${err[k] ? 'field-error' : ''}`} aria-invalid={!!err[k]} />
      )}
      {hint && !err[k] && <p className="mt-1.5 text-xs text-muted">{hint}</p>}
      {err[k] && <p className="mt-1.5 text-sm text-red-600">{err[k]}</p>}
    </div>
  );
}

export default function QuoteForm() {
  const [params] = useSearchParams();
  const pre = alias[params.get('mode')] || params.get('mode');
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [d, setD] = useState(() => {
    // Coming back to finish an enquiry: restore what was already typed (unless a new mode/route was picked).
    const saved = !params.get('mode') && !params.get('pol') && !params.get('pod') ? loadDraft() : null;
    const extra = Object.fromEntries(['containers', 'weight', 'commodity', 'notes'].filter((k) => params.get(k)).map((k) => [k, params.get(k)]));
    return saved || { mode: modes.some((m) => m.v === pre) ? pre : 'sea', pol: params.get('pol') || '', pod: params.get('pod') || '', cargoType: params.get('mode') === 'reefer' ? 'Non-Hazardous' : '', container: params.get('container') || (params.get('mode') === 'reefer' ? '20" RF' : ''), ...extra };
  });
  const [err, setErr] = useState({});
  const [status, setStatus] = useState('idle');
  const [summary, setSummary] = useState('');
  const [sumBusy, setSumBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  useEffect(() => { if (status !== 'ok') saveDraft(d); }, [d, status]);
  const set = (k) => (e) => { const v = e?.target ? (e.target.type === 'checkbox' ? e.target.checked : e.target.value) : e; setD((x) => ({ ...x, [k]: v })); setErr((x) => ({ ...x, [k]: undefined })); };
  const ctx = { d, set, err };
  const containerMode = d.mode === 'sea' || d.mode === 'road';

  function validate(s) {
    const e = {};
    if (s === 0) {
      if (!d.pol?.trim()) e.pol = d.mode === 'road' ? 'Enter pickup location' : 'Enter port / place of loading';
      if (!d.pod?.trim()) e.pod = d.mode === 'road' ? 'Enter delivery location' : 'Enter port / place of discharge';
    }
    if (s === 1) {
      if (d.mode === 'sea' && !d.container) e.container = 'Select a container type';
      if (!d.commodity?.trim()) e.commodity = 'Enter the commodity';
      if (!d.cargoType) e.cargoType = 'Select cargo type';
      if (d.mode !== 'customs' && d.mode !== 'warehousing' && !(Number(d.weight) > 0)) e.weight = 'Enter cargo weight';
    }
    if (s === 2) {
      if (!d.name?.trim()) e.name = 'Please enter your name';
      if (!emailRe.test(d.email || '')) e.email = 'Please enter a valid email';
      if (!phoneRe.test(d.mobile || '')) e.mobile = 'Please enter a valid mobile number';
    }
    if (s === 3 && !d.consent) e.consent = 'Please confirm so we can contact you';
    setErr(e);
    return !Object.keys(e).length;
  }
  const go = (n) => { setDir(n > step ? 1 : -1); setStep(n); document.getElementById('quote-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  const next = () => validate(step) && go(step + 1);

  const modeLabel = modes.find((m) => m.v === d.mode)?.label;
  const plain = useMemo(() => [
    `Shipment Mode: ${modeLabel}`,
    `${d.mode === 'road' ? 'Pickup' : 'Port of Loading (POL)'}: ${d.pol || ''}`,
    `${d.mode === 'road' ? 'Delivery' : 'Port of Discharge (POD)'}: ${d.pod || ''}`,
    d.finalDest ? `Final Destination: ${d.finalDest}` : null,
    d.container ? `Type of Container: ${d.container}` : null,
    `Commodity: ${d.commodity || ''}`,
    d.freeDays ? `Detention Free Days: ${d.freeDays}` : null,
    d.weight ? `Cargo Weight: ${d.weight} MT` : null,
    d.containers ? `No of Containers: ${d.containers}` : null,
    `Cargo Type: ${d.cargoType || ''}`,
    d.ready ? `Cargo ready date: ${d.ready}` : null,
    `Name: ${d.name || ''}`, `Company Name: ${d.company || '—'}`, `Email: ${d.email || ''}`, `Mobile No: ${d.mobile || ''}`,
    d.notes ? `Additional requirements: ${d.notes}` : null,
  ].filter(Boolean).join('\n'), [d, modeLabel]);

  async function aiSummary() {
    setSumBusy(true);
    try {
      const { reply } = await api.chat([{ role: 'user', content: `Summarise this freight enquiry for Shipal's quotation team in 4-6 crisp bullet points. Flag missing information the team should ask for. Do not invent prices or transit times.\n\n${plain}` }], 'summary');
      setSummary(reply);
    } catch { setErr((x) => ({ ...x, summary: 'AI summary is not connected on this deployment — your details will be sent exactly as entered.' })); }
    finally { setSumBusy(false); }
  }
  async function submit(e) {
    e.preventDefault();
    if (!validate(3)) return;
    setStatus('sending');
    try { await api.quote({ ...d, serviceLabel: modeLabel, summary, website: d.website || '' }); markDone(); setStatus('ok'); }
    catch (ex) { setStatus(ex instanceof ApiUnavailable ? 'unavailable' : 'error'); }
  }
  const mailto = `mailto:${company.email}?subject=${encodeURIComponent(`Shipment Enquiry – ${modeLabel} – ${d.pol || ''} to ${d.pod || ''}`)}&body=${encodeURIComponent(plain)}`;

  if (status === 'ok') return (
    <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease }} className="card p-10 text-center sm:p-14">
      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }} className="mx-auto grid size-20 place-items-center rounded-full bg-brand text-white shadow-glow"><PartyPopper className="size-9" /></motion.span>
      <h2 className="mt-7 text-3xl font-extrabold">Thank you, {d.name?.split(' ')[0]}!</h2>
      <p className="lead mx-auto mt-4 max-w-md">Your shipment enquiry has been received. Shipal's team will review it and reply to <strong className="text-ink">{d.email}</strong>.</p>
      <p className="mt-3 text-sm text-muted">Office hours: Mon – Sat, 9:45 AM – 6:30 PM</p>
    </motion.div>
  );

  return (
    <form id="quote-form" onSubmit={submit} noValidate className="card scroll-mt-32 overflow-hidden shadow-lift">
      <div className="border-b border-line px-5 py-5 sm:px-9">
        <ol className="flex items-center gap-2">
          {steps.map((s, i) => (
            <li key={s} className="flex flex-1 items-center gap-2 last:flex-none">
              <button type="button" disabled={i > step} onClick={() => i < step && go(i)} className={`grid size-9 shrink-0 place-items-center rounded-full text-sm font-bold transition-all duration-500 ${i < step ? 'bg-brand text-white' : i === step ? 'bg-ink text-white ring-4 ring-brand/20' : 'bg-soft text-muted'}`}>
                {i < step ? <Check className="size-4" /> : i + 1}
              </button>
              <span className={`hidden text-sm font-semibold md:block ${i === step ? 'text-ink' : 'text-muted'}`}>{s}</span>
              {i < steps.length - 1 && <span className="relative h-0.5 flex-1 overflow-hidden rounded bg-line"><motion.span className="absolute inset-y-0 left-0 bg-brand" animate={{ width: i < step ? '100%' : '0%' }} transition={{ duration: 0.6, ease }} /></span>}
            </li>
          ))}
        </ol>
        <p className="mt-3 text-sm text-muted md:hidden">Step {step + 1} of 4 · <span className="font-semibold text-ink">{steps[step]}</span></p>
      </div>

      <div className="relative overflow-hidden p-5 sm:p-9">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div key={step} initial={{ opacity: 0, x: dir * 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: dir * -40 }} transition={{ duration: 0.4, ease }}>
            {step === 0 && (
              <div className="space-y-6">
                <fieldset>
                  <legend className="label">Shipment Mode <span className="text-brand">*</span></legend>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                    {modes.map((m) => (
                      <button type="button" key={m.v} onClick={() => set('mode')(m.v)} aria-pressed={d.mode === m.v}
                        className={`flex min-h-24 flex-col items-center justify-center gap-2 rounded-2xl border p-3 text-center text-sm font-semibold transition-all duration-300 ${d.mode === m.v ? 'border-brand bg-brand text-white shadow-glow' : 'border-line bg-white text-ink hover:border-brand/60'}`}>
                        <m.icon className="size-6" />{m.label}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field {...ctx} k="pol" req label={d.mode === 'road' ? 'Pickup location' : 'Port of Loading (POL)'} ph={d.mode === 'road' ? 'City / address' : 'e.g. Nhava Sheva'} />
                  <Field {...ctx} k="pod" req label={d.mode === 'road' ? 'Delivery location' : 'Port of Discharge (POD)'} ph={d.mode === 'road' ? 'City / address' : 'e.g. Jebel Ali'} />
                  <Field {...ctx} k="finalDest" label="Final Destination" ph="City / country" />
                  <Field {...ctx} k="ready" label="Cargo ready date" type="date" />
                </div>
              </div>
            )}
            {step === 1 && (
              <div className="grid gap-5 sm:grid-cols-2">
                {containerMode && <Field {...ctx} k="container" req={d.mode === 'sea'} label="Type of Container" type="select" opts={containerTypes} />}
                <Field {...ctx} k="commodity" req label="Commodity" ph="e.g. Textile garments" />
                <Field {...ctx} k="cargoType" req label="Cargo Type" type="select" opts={['Hazardous', 'Non-Hazardous']} />
                {d.mode !== 'customs' && d.mode !== 'warehousing' && <Field {...ctx} k="weight" req label="Cargo Weight in MT" type="number" ph="e.g. 18.5" />}
                {containerMode && <Field {...ctx} k="containers" label="No of Containers" type="number" ph="e.g. 2" />}
                {containerMode && <Field {...ctx} k="freeDays" label="Detention Free Days" type="number" ph="e.g. 14" />}
              </div>
            )}
            {step === 2 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <Field {...ctx} k="name" req label="Your Name" auto="name" ph="Full name" />
                <Field {...ctx} k="company" label="Company Name" auto="organization" ph="Company" />
                <Field {...ctx} k="email" req label="Email" type="email" auto="email" ph="you@company.com" />
                <Field {...ctx} k="mobile" req label="Mobile No" type="tel" auto="tel" ph="+91 98xxxxxxxx" />
                <input type="text" tabIndex={-1} autoComplete="off" value={d.website || ''} onChange={set('website')} className="hidden" aria-hidden />
              </div>
            )}
            {step === 3 && (
              <div className="space-y-6">
                <Field {...ctx} k="notes" label="Additional requirements" type="textarea" full ph="Insurance, packing, door delivery, Incoterms (EXW / FOB / CIF)…" />
                <div className="rounded-3xl border border-line bg-soft p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="font-display font-bold text-ink">Your enquiry</p>
                    <button type="button" onClick={aiSummary} disabled={sumBusy} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-brand/30 bg-white px-4 text-sm font-semibold text-brand disabled:opacity-60">
                      {sumBusy ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />} Organise with AI
                    </button>
                  </div>
                  {summary && <div className="mt-4 whitespace-pre-line rounded-2xl bg-white p-4 text-[16.5px] leading-relaxed text-ink ring-1 ring-brand/20"><p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-brand"><Sparkles className="size-3.5" />AI summary for our team</p>{summary}</div>}
                  {err.summary && <p className="mt-3 text-sm text-muted">{err.summary}</p>}
                  <pre className="mt-4 whitespace-pre-wrap font-sans text-sm leading-relaxed text-body">{plain}</pre>
                </div>
                <label className="flex items-start gap-3 text-[16.5px] text-ink">
                  <input type="checkbox" checked={!!d.consent} onChange={set('consent')} className="mt-1 size-5 shrink-0 accent-[#0A9BD8]" />
                  <span>I agree that Shipal may contact me about this enquiry.</span>
                </label>
                {err.consent && <p className="-mt-3 text-sm text-red-600">{err.consent}</p>}
                {status === 'unavailable' && (
                  <div className="rounded-3xl border border-amber-300 bg-amber-50 p-5 text-[16.5px]">
                    <p className="flex items-center gap-2 font-semibold text-amber-900"><AlertTriangle className="size-5" />Online submission isn't connected on this deployment yet.</p>
                    <p className="mt-1.5 text-amber-900/80">Your enquiry has <strong>not</strong> been sent. Please email it to our team — the details are pre-filled.</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <a href={mailto} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand px-5 font-semibold text-white"><Mail className="size-4" />Email {company.email}</a>
                      <button type="button" onClick={async () => { try { await navigator.clipboard.writeText(plain); setCopied(true); } catch {} }} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-white px-5 font-semibold text-ink"><Copy className="size-4" />{copied ? 'Copied' : 'Copy details'}</button>
                    </div>
                  </div>
                )}
                {status === 'error' && <p className="rounded-2xl bg-red-50 p-4 text-red-700">Something went wrong while sending. Please try again or email {company.email}.</p>}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-line px-5 py-5 sm:px-9">
        {step > 0 ? <button type="button" onClick={() => go(step - 1)} className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 font-semibold text-ink hover:bg-soft"><ArrowLeft className="size-4" />Back</button> : <span />}
        {step < 3 ? (
          <button type="button" onClick={next} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand px-7 font-semibold text-white shadow-glow transition hover:-translate-y-0.5">Continue<ArrowRight className="size-4" /></button>
        ) : (
          <button type="submit" disabled={status === 'sending'} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand px-7 font-semibold text-white shadow-glow transition hover:-translate-y-0.5 disabled:opacity-60">
            {status === 'sending' ? <><Loader2 className="size-4 animate-spin" />Sending…</> : <>Submit<ArrowRight className="size-4" /></>}
          </button>
        )}
      </div>
    </form>
  );
}