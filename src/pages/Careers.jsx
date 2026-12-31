import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { UploadCloud, FileText, Loader2, CheckCircle2, AlertTriangle, Mail, RotateCcw, Send, Rocket, Users, TrendingUp, FileSearch, PhoneCall, User, ArrowRight, BadgeCheck } from 'lucide-react';
import { careers, company } from '../data/content.js';
import { Seo, PageHero, Reveal, MaskHeading, breadcrumbLd, fadeUp, stagger, ease } from '../components/ui';
import { Ship, MapPin, Briefcase, Sparkles } from 'lucide-react';

const API = import.meta.env.VITE_API_BASE || '';
const okType = /\.(pdf|doc|docx)$/i;

function CareerForm() {
  const empty = { first: '', last: '', email: '', phone: '' };
  const [d, setD] = useState(empty);
  const [file, setFile] = useState(null);
  const [err, setErr] = useState({});
  const [status, setStatus] = useState('idle');
  const fileRef = useRef(null);
  const set = (k) => (e) => { setD((x) => ({ ...x, [k]: e.target.value })); setErr((x) => ({ ...x, [k]: undefined })); };
  const pick = (f) => {
    if (!f) return;
    if (!okType.test(f.name)) return setErr((x) => ({ ...x, file: 'Please upload a PDF, DOC or DOCX file' }));
    if (f.size > 5 * 1024 * 1024) return setErr((x) => ({ ...x, file: 'File must be under 5 MB' }));
    setFile(f); setErr((x) => ({ ...x, file: undefined }));
  };
  const reset = () => { setD(empty); setFile(null); setErr({}); setStatus('idle'); };
  async function submit(e) {
    e.preventDefault();
    const er = {};
    if (!d.first.trim()) er.first = 'Required';
    if (!d.last.trim()) er.last = 'Required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) er.email = 'Enter a valid email';
    if (!/^[+()\d\s-]{7,18}$/.test(d.phone)) er.phone = 'Enter a valid contact number';
    if (!file) er.file = 'Please attach your resume';
    setErr(er); if (Object.keys(er).length) return;
    setStatus('sending');
    try {
      const fd = new FormData(); Object.entries(d).forEach(([k, v]) => fd.append(k, v)); fd.append('resume', file);
      const res = await fetch(`${API}/api/career`, { method: 'POST', body: fd });
      const json = (res.headers.get('content-type') || '').includes('json') ? await res.json() : null;
      if (!json || res.status === 503) return setStatus('unavailable');
      setStatus(res.ok ? 'ok' : 'error');
    } catch { setStatus('unavailable'); }
  }
  const F = (k, label, type = 'text', auto) => (
    <div>
      <label htmlFor={`c-${k}`} className="label">{label}<span className="text-heading">&nbsp;*</span></label>
      <input id={`c-${k}`} type={type} autoComplete={auto} value={d[k]} onChange={set(k)} className={`field ${err[k] ? 'field-error' : ''}`} aria-invalid={!!err[k]} />
      {err[k] && <p className="mt-1.5 text-sm text-red-600">{err[k]}</p>}
    </div>
  );
  if (status === 'ok') return <div className="card p-10 text-center shadow-lift"><CheckCircle2 className="mx-auto size-14 text-heading" /><h3 className="mt-5 text-2xl font-extrabold">Application received</h3><p className="mt-2 text-body">Thank you, {d.first}. Our team will review your resume and get in touch.</p></div>;
  return (
    <form id="apply-form" onSubmit={submit} onReset={reset} noValidate className="card scroll-mt-32 space-y-5 p-6 shadow-lift sm:p-10">
      <h2 className="text-3xl font-extrabold">Apply now</h2>
      <div className="grid gap-5 sm:grid-cols-2">{F('first', 'First Name', 'text', 'given-name')}{F('last', 'Last Name', 'text', 'family-name')}</div>
      <div className="grid gap-5 sm:grid-cols-2">{F('email', 'Email', 'email', 'email')}{F('phone', 'Contact Number', 'tel', 'tel')}</div>
      <div>
        <span className="label">Resume (PDF, DOC or DOCX)<span className="text-heading">&nbsp;*</span></span>
        <button type="button" onClick={() => fileRef.current?.click()} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); pick(e.dataTransfer.files[0]); }}
          className={`flex w-full flex-col items-center justify-center gap-2 rounded-3xl border-2 border-dashed p-8 text-center transition ${err.file ? 'border-red-300 bg-red-50' : 'border-line bg-soft hover:border-brand hover:bg-mist'}`}>
          {file ? <><FileText className="size-8 text-heading" /><span className="font-semibold text-ink">{file.name}</span><span className="text-sm text-muted">{(file.size / 1024).toFixed(0)} KB · click to change</span></>
            : <><UploadCloud className="size-8 text-heading" /><span className="font-semibold text-ink">Drop your resume here or click to browse</span><span className="text-sm text-muted">PDF, DOC or DOCX · max 5 MB</span></>}
        </button>
        <input ref={fileRef} type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={(e) => pick(e.target.files[0])} />
        {err.file && <p className="mt-1.5 text-sm text-red-600">{err.file}</p>}
      </div>
      {status === 'unavailable' && (
        <div className="rounded-3xl border border-amber-300 bg-amber-50 p-5 text-amber-900">
          <p className="flex items-center gap-2 font-semibold"><AlertTriangle className="size-5" />Online applications aren't connected on this deployment yet.</p>
          <p className="mt-1 text-sm">Your application has <strong>not</strong> been sent. Please email your resume to <a className="font-semibold underline" href={`mailto:${company.email}?subject=${encodeURIComponent(`Job application – ${d.first} ${d.last}`)}`}>{company.email}</a>.</p>
        </div>
      )}
      {status === 'error' && <p className="rounded-2xl bg-red-50 p-4 text-red-700">Something went wrong. Please try again or email {company.email}.</p>}
      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={status === 'sending'} className="inline-flex min-h-12 items-center gap-2 rounded-full btn-logo px-7 font-semibold text-white shadow-glow transition hover:-translate-y-0.5 disabled:opacity-60">{status === 'sending' ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}Submit</button>
        <button type="reset" className="inline-flex min-h-12 items-center gap-2 rounded-full btn-logo px-6 font-semibold text-white"><RotateCcw className="size-4" />Reset</button>
      </div>
    </form>
  );
}

// Navy "We're hiring" card with a resume illustration (left of the form).
function HiringCard() {
  const toForm = () => { const f = document.getElementById('apply-form'); f?.scrollIntoView({ behavior: 'smooth', block: 'start' }); setTimeout(() => document.getElementById('c-first')?.focus({ preventScroll: true }), 600); };
  return (
    <div className="relative isolate flex min-h-[430px] flex-col overflow-hidden rounded-[32px] bg-gradient-to-br from-[#3a3f8f] via-navy-900 to-[#0a8fd0] p-6 text-white shadow-[0_50px_100px_-45px_rgba(8,26,61,.85)] sm:p-10">
      {/* decoration: dots + rings */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-[0.12] [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:22px_22px]" />
      <div aria-hidden className="pointer-events-none absolute -right-28 -top-28 -z-10 size-80 rounded-full border border-white/20" />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-32 -z-10 size-96 rounded-full border border-dashed border-white/15" />
      <div aria-hidden className="pointer-events-none absolute -bottom-24 right-0 -z-10 size-72 rounded-full bg-sky/30 blur-[90px]" />

      <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] ring-1 ring-white/20 backdrop-blur-sm">
        <span className="relative flex size-2.5"><span className="absolute inset-0 animate-ping rounded-full bg-emerald-300/70" /><span className="relative size-2.5 rounded-full bg-emerald-400" /></span>
        We're hiring
      </span>
      <h2 className="mt-5 font-display text-5xl font-bold leading-none text-white sm:text-6xl">Apply now</h2>
      <p className="mt-4 max-w-xs text-lg leading-snug text-white/80">Share your resume — our team reviews every application.</p>

      <div className="mt-auto flex items-end justify-between gap-4 pt-10">
        <button type="button" onClick={toForm} aria-label="Go to the application form" className="group grid size-14 shrink-0 place-items-center rounded-full bg-white text-navy shadow-xl transition hover:scale-105">
          <ArrowRight className="size-5 transition-transform group-hover:translate-x-0.5" />
        </button>
        {/* resume illustration */}
        <motion.div aria-hidden initial={{ y: 20, opacity: 0, rotate: 3 }} whileInView={{ y: 0, opacity: 1, rotate: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="w-[190px] rounded-2xl bg-white p-4 text-navy shadow-[0_30px_60px_-20px_rgba(0,0,0,.45)] sm:w-[250px]">
          <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-navy to-sky-600 text-white"><User className="size-4" /></span>
              <span className="flex-1 space-y-1.5"><span className="block h-2 w-4/5 rounded-full bg-navy/70" /><span className="block h-2 w-1/2 rounded-full bg-navy/15" /></span>
            </div>
            <div className="mt-4 space-y-2">
              <span className="block h-1.5 w-full rounded-full bg-navy/10" /><span className="block h-1.5 w-11/12 rounded-full bg-navy/10" />
              <span className="block h-1.5 w-full rounded-full bg-navy/10" /><span className="block h-1.5 w-3/4 rounded-full bg-navy/10" />
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-sky-50 px-2 py-1 text-[11px] font-semibold text-navy"><FileText className="size-3.5" />resume.pdf</span>
              <BadgeCheck className="size-5 text-sky-600" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

const PERKS = [
  [TrendingUp, 'Build your skills', 'Learn ocean, air and reefer logistics hands-on with an experienced team.'],
  [Rocket, 'Grow your career', 'Take on real responsibility early and grow with the business.'],
  [Users, 'Join a dedicated team', 'Work alongside people who care about every shipment.'],
];

/* ---------- Careers hero ----------
   Text on the left; on the right a Shipal "crew ID card" hanging from a lanyard that
   gently swings — the empty photo slot says "this could be you". */
function CareersHero() {
  const toForm = () => document.getElementById('apply-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  const year = new Date().getFullYear();
  return (
    <section className="relative isolate overflow-hidden pb-2 pt-24 sm:pt-[104px]">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black_60%,transparent)]">
        <div className="absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-sky/15 blur-[120px]" />
        <div className="absolute -left-40 top-40 h-[420px] w-[420px] rounded-full bg-navy/10 blur-[120px]" />
        <div className="dotgrid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
      </div>

      <div className="wrap grid items-start gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
        {/* LEFT */}
        <div className="pt-6 lg:pt-12">
          <Reveal>
            <span className="inline-flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-sm font-semibold text-navy shadow-[0_10px_30px_-15px_rgba(8,26,61,.45)] ring-1 ring-navy/10">
              <span className="rounded-full bg-gradient-to-r from-navy to-[#2f4fa3] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-white">Careers</span>
              <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" /><span className="relative inline-flex size-2 rounded-full bg-emerald-500" /></span>
              We’re hiring
            </span>
          </Reveal>
          <MaskHeading as="h1" immediate delay={0.3} className="mt-7 font-display text-[clamp(2.3rem,4.2vw,4.4rem)] font-extrabold leading-[1.04] tracking-[-0.02em] text-navy"
            lines={['Join our team and', <span key="b">build your <span className="bg-gradient-to-r from-[#2f4fa3] via-sky-600 to-sky bg-clip-text text-transparent">career.</span></span>]} />
          <Reveal delay={0.5}>
            <p className="mt-8 max-w-xl border-l-[3px] border-sky pl-5 text-[clamp(17px,1.35vw,20px)] leading-relaxed text-navy/75">{careers.text}</p>
          </Reveal>
          <Reveal delay={0.6} className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={toForm} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-navy px-7 font-semibold text-white shadow-[0_14px_30px_-14px_rgba(60,65,131,.9)] transition hover:-translate-y-0.5 hover:bg-sky-600">Apply now <ArrowRight size={18} /></button>
            <a href={`mailto:${company.email}?subject=${encodeURIComponent('Career enquiry')}`} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 font-semibold text-navy ring-1 ring-navy/15 transition hover:ring-navy/40"><Mail size={18} /> Email your CV</a>
          </Reveal>
          <Reveal delay={0.7} className="mt-8 flex flex-wrap gap-2.5">
            {[[TrendingUp, 'Build your skills'], [Rocket, 'Grow your career'], [Users, 'Dedicated team']].map(([I, t]) => (
              <span key={t} className="inline-flex items-center gap-2 rounded-2xl bg-white/80 px-3 py-2 text-[13px] font-semibold text-navy ring-1 ring-navy/10 backdrop-blur">
                <span className="grid size-7 place-items-center rounded-lg bg-sky/15 text-sky-600"><I size={15} /></span>{t}
              </span>
            ))}
          </Reveal>
        </div>

        {/* RIGHT: swinging crew ID card */}
        <div className="relative mx-auto h-[600px] w-full max-w-[400px] sm:h-[610px] lg:mr-6">
          <div aria-hidden className="absolute inset-x-6 bottom-6 top-28 -z-10 rounded-[2.4rem] bg-gradient-to-br from-sky/30 via-transparent to-navy/25 blur-2xl" />
          <motion.div
            initial={{ y: -260, rotate: 0 }}
            animate={{ y: 0, rotate: [0, 6, -4, 2.5, -1.5, 0] }}
            transition={{ y: { duration: 1, delay: 0.3, ease }, rotate: { duration: 2.4, delay: 1.1, ease: 'easeOut' } }}
            style={{ transformOrigin: '50% 0%' }}
            className="absolute inset-x-0 top-0 flex flex-col items-center"
          >
            <motion.div animate={{ rotate: [0, 1.6, 0, -1.6, 0] }} transition={{ duration: 6, delay: 3.5, repeat: Infinity, ease: 'easeInOut' }} style={{ transformOrigin: '50% 0%' }} className="flex flex-col items-center">
              {/* lanyard */}
              <div className="relative h-14 w-10">
                <div className="absolute inset-y-0 left-1/2 w-5 -translate-x-1/2 bg-[repeating-linear-gradient(180deg,#3c4183_0_14px,#2f4fa3_14px_28px)] shadow-inner" />
                <span className="absolute inset-x-0 top-0 text-center font-display text-[8px] font-bold tracking-[0.3em] text-white [writing-mode:vertical-rl]">SHIPAL</span>
              </div>
              <div className="-mt-1 h-5 w-9 rounded-md bg-gradient-to-b from-slate-300 to-slate-400 shadow" />
              <div className="-mt-1 h-3 w-14 rounded-t-md bg-slate-200 ring-1 ring-slate-300" />

              {/* the card */}
              <div className="relative w-[300px] overflow-hidden rounded-[1.6rem] bg-white shadow-[0_40px_80px_-35px_rgba(8,26,61,.65)] ring-1 ring-navy/10 sm:w-[320px]">
                <div className="relative overflow-hidden bg-gradient-to-br from-[#0a1f4d] via-navy to-[#2f4fa3] px-6 pb-14 pt-5 text-white">
                  <div aria-hidden className="absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(255,255,255,.25)_1px,transparent_1px)] [background-size:14px_14px]" />
                  <div className="relative flex items-center justify-between">
                    <span className="font-display text-lg font-extrabold italic tracking-tight">shipal</span>
                    <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] ring-1 ring-white/20">Crew pass</span>
                  </div>
                </div>
                {/* photo slot */}
                <div className="absolute left-1/2 top-[70px] grid size-24 -translate-x-1/2 place-items-center rounded-2xl border-[3px] border-dashed border-sky bg-sky/10 ring-4 ring-white">
                  <span className="text-center">
                    <User size={30} className="mx-auto text-sky-600" />
                    <span className="mt-0.5 block text-[10px] font-bold uppercase tracking-wider text-sky-600">Your photo</span>
                  </span>
                </div>
                <div className="px-6 pb-6 pt-16 text-center">
                  <p className="font-display text-2xl font-extrabold text-navy">This could be you</p>
                  <p className="mt-1 text-sm font-semibold text-sky-600">Future Shipal team member</p>
                  <div className="mt-5 grid grid-cols-2 gap-2 text-left">
                    {[[Briefcase, 'Department', 'Freight & logistics'], [MapPin, 'Base', 'Mumbai, India'], [Ship, 'Modes', 'Sea · Air'], [Sparkles, 'Joining', `${year}`]].map(([I, k, v]) => (
                      <div key={k} className="rounded-xl bg-[#f4f7fc] px-3 py-2 ring-1 ring-navy/5">
                        <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate"><I size={12} className="text-sky-600" />{k}</span>
                        <span className="mt-0.5 block text-[13px] font-bold text-navy">{v}</span>
                      </div>
                    ))}
                  </div>
                  <button type="button" onClick={toForm} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-navy to-[#2f4fa3] py-3 text-sm font-bold text-white transition hover:opacity-90">
                    <BadgeCheck size={16} /> Claim your pass – apply
                  </button>
                  {/* barcode */}
                  <div aria-hidden className="mx-auto mt-4 h-7 w-40 bg-[repeating-linear-gradient(90deg,#3c4183_0_2px,transparent_2px_4px,#3c4183_4px_5px,transparent_5px_8px)] opacity-70" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function Careers() {
  const crumbs = [{ label: 'Careers', to: '/careers' }];
  return (
    <>
      <Seo title="Careers at Shipal – Join Our Logistics Team" description="Join Shipal Line India Pvt Ltd. We invite dedicated, passionate professionals to build their careers in logistics. Apply with your resume." path="/careers" jsonLd={breadcrumbLd([{ label: 'Home', to: '/' }, ...crumbs])} />
      <CareersHero />

      {/* perks band */}
      <section className="wrap pt-10">
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#061a3d] via-navy-900 to-[#0b3a78] p-6 text-white shadow-[0_50px_100px_-50px_rgba(8,26,61,.8)] sm:p-10">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sky/25 blur-[100px]" />
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:22px_22px]" />
          <motion.ul initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger(0.12)} className="relative grid gap-4 md:grid-cols-3">
            {PERKS.map(([I, t, d]) => (
              <motion.li key={t} variants={fadeUp} className="rounded-2xl bg-white/[0.06] p-6 ring-1 ring-white/10 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-white/[0.1]">
                <span className="grid size-12 place-items-center rounded-xl bg-gradient-to-br from-sky to-[#2f72c0] text-white shadow-[0_0_0_6px_rgba(8,168,228,.15)]"><I className="size-5" /></span>
                <p className="mt-5 font-display text-xl font-bold text-white">{t}</p>
                <p className="mt-1.5 text-white/70">{d}</p>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      <section className="sec !pt-16">
        <div className="wrap grid items-start gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
          <div className="lg:sticky lg:top-28">
            <Reveal><HiringCard /></Reveal>
            <Reveal delay={0.1}>
              <ol className="mt-5 grid gap-3 sm:grid-cols-3">
                {[[Send, 'You apply', 'Send your resume'], [FileSearch, 'We review', 'Every application'], [PhoneCall, 'We call you', 'When a role fits']].map(([I, t, dsc], i) => (
                  <li key={t} className="rounded-2xl border border-line bg-white p-4 shadow-soft">
                    <span className="flex items-center gap-2"><span className="grid size-9 place-items-center rounded-xl bg-sky-50 text-sky-600"><I className="size-4" /></span><span className="text-xs font-bold text-sky-600">0{i + 1}</span></span>
                    <p className="mt-3 font-display font-bold text-navy">{t}</p>
                    <p className="text-sm text-slate">{dsc}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
            <Reveal delay={0.15}><p className="mt-5 flex flex-wrap items-center gap-2 text-sm text-muted"><Mail className="size-4 text-heading" />No openings listed right now — you can also email your resume to <a href={`mailto:${company.email}`} className="font-semibold text-heading hover:underline">{company.email}</a></p></Reveal>
          </div>
          <Reveal delay={0.1}><CareerForm /></Reveal>
        </div>
      </section>
    </>
  );
}