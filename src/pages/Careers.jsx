import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { UploadCloud, FileText, Loader2, CheckCircle2, AlertTriangle, Mail, RotateCcw, Send, Rocket, Users, TrendingUp } from 'lucide-react';
import { careers, company } from '../data/content.js';
import { Seo, PageHero, Reveal, SectionHead, Img, breadcrumbLd, fadeUp, stagger } from '../components/ui';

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
    <form onSubmit={submit} onReset={reset} noValidate className="card space-y-5 p-6 shadow-lift sm:p-10">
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

export default function Careers() {
  const crumbs = [{ label: 'Careers', to: '/careers' }];
  return (
    <>
      <Seo title="Careers at Shipal – Join Our Logistics Team" description="Join Shipal Line India Pvt Ltd. We invite dedicated, passionate professionals to build their careers in logistics. Apply with your resume." path="/careers" jsonLd={breadcrumbLd([{ label: 'Home', to: '/' }, ...crumbs])} />
      <PageHero image="team" title="Join our team and build your *career*" text={careers.text} crumbs={crumbs} />
      <section className="sec !pt-16">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <Img k="team" className="aspect-[4/3] rounded-[32px]" sizes="(min-width:1024px) 600px, 100vw" />
            <motion.ul initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger(0.1)} className="mt-6 grid gap-3 sm:grid-cols-3">
              {[[TrendingUp, 'Build your skills'], [Rocket, 'Grow your career'], [Users, 'Join a dedicated team']].map(([I, t]) => (
                <motion.li key={t} variants={fadeUp} className="rounded-2xl border border-line p-4"><I className="size-5 text-heading" /><p className="mt-2 font-display font-bold text-ink">{t}</p></motion.li>
              ))}
            </motion.ul>
            <Reveal className="mt-8"><SectionHead kicker="Open positions" title="No openings listed right *now*" text="We're always happy to hear from dedicated, passionate professionals. Send your resume and we'll reach out when a suitable role opens." /></Reveal>
          </div>
          <Reveal delay={0.1}><CareerForm /></Reveal>
        </div>
      </section>
      <section className="wrap pb-20 text-sm text-muted"><p className="flex items-center gap-2"><Mail className="size-4 text-heading" />You can also email your resume to {company.email}</p></section>
    </>
  );
}