import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, Clock, MapPin, ExternalLink, Loader2, Send, CheckCircle2, AlertTriangle, MessageCircle } from 'lucide-react';
import { company, offices } from '../data/content.js';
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

export default function Contact() {
  const crumbs = [{ label: 'Contact Us', to: '/contact' }];
  const [sel, setSel] = useState(offices[0].id);
  const office = offices.find((o) => o.id === sel);
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(office.map)}&output=embed`;
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.map)}`;
  const hq = offices[0];
  const groups = ['Our Location', 'Overseas Branches', 'Branches'];

  return (
    <>
      <Seo title="Contact Us – Shipal Offices in Mumbai, Delhi-NCR, Chennai & Bangkok" description="Contact Shipal Line India Pvt Ltd. Corporate Office: 209 Nirma Plaza, Marol, Andheri East, Mumbai 400059. Email import.mum@shipal.com, Tel +022-44553345." path="/contact"
        jsonLd={[breadcrumbLd([{ label: 'Home', to: '/' }, ...crumbs]), { '@context': 'https://schema.org', '@type': 'LocalBusiness', '@id': `${SITE}/#mumbai`, name: 'Shipal Line India Pvt Ltd – Corporate Office', parentOrganization: { '@id': `${SITE}/#org` }, email: company.email, telephone: '+91-22-44553345',
          address: { '@type': 'PostalAddress', streetAddress: '209 Nirma Plaza, Makwana Road, Marol, Near Marol Metro, Andheri East', addressLocality: 'Mumbai', postalCode: '400059', addressRegion: 'Maharashtra', addressCountry: 'IN' },
          openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:45', closes: '18:30' }] }]} />
      <PageHero image="dock" title="Contact *Us*" text="We're here to help! Get in touch with one of our offices below." crumbs={crumbs} />

      <section className="pt-14">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger(0.1)} className="wrap grid gap-4 md:grid-cols-3">
          {[
            [Mail, 'Email', <a href={`mailto:${company.email}`} className="break-all hover:text-heading">{company.email}</a>],
            [Phone, 'Call', <span className="flex flex-col">{hq.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="hover:text-heading">{p.label}: {p.display}</a>)}</span>],
            [Clock, 'Working hours', <span className="flex flex-col"><span>Monday – Saturday: 9:45 AM – 6:30 PM</span><span>Sunday: Closed</span></span>],
          ].map(([I, t, v]) => (
            <motion.div key={t} variants={fadeUp}><Tilt><div className="group h-full rounded-[28px] border border-line bg-white p-7 shadow-soft">
              <span className="grid size-12 place-items-center rounded-2xl bg-brand text-white shadow-glow transition-transform duration-500 group-hover:-rotate-6"><I className="size-5" /></span>
              <h2 className="mt-5 text-lg font-bold">{t}</h2>
              <div className="mt-1.5 text-[16.5px] leading-relaxed text-body">{v}</div>
            </div></Tilt></motion.div>
          ))}
        </motion.div>
        <div className="wrap mt-4">
          <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 rounded-[28px] border border-line p-6 transition hover:border-brand">
            <span className="flex items-center gap-4"><span className="grid size-12 place-items-center rounded-2xl bg-mist text-heading"><WhatsAppIcon className="size-5" /></span><span><span className="block font-display text-lg font-bold text-ink">Chat on WhatsApp</span><span className="text-sm text-muted">{company.whatsappDisplay}</span></span></span>
            <ExternalLink className="size-5 text-muted transition group-hover:text-heading" />
          </a>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead kicker="Find Us on the Map" title="Our offices in India & *Thailand*" />
          <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
            <div className="space-y-6">
              {groups.map((g) => (
                <div key={g}>
                  <p className="kicker mb-3">{g}</p>
                  <div className="grid gap-3">
                    {offices.filter((o) => o.group === g).map((o) => (
                      <button key={o.id} onClick={() => setSel(o.id)} aria-pressed={sel === o.id} className={`rounded-[24px] border p-6 text-left transition-all duration-500 ${sel === o.id ? 'border-brand bg-mist/70 shadow-soft' : 'border-line bg-white hover:border-ink/30'}`}>
                        <div className="flex items-start gap-4">
                          <span className={`grid size-11 shrink-0 place-items-center rounded-xl transition ${sel === o.id ? 'bg-brand text-white' : 'bg-soft text-heading'}`}><MapPin className="size-5" /></span>
                          <div className="min-w-0">
                            <h3 className="text-lg font-bold">{o.title}</h3>
                            <p className="mt-1.5 text-[16.5px] leading-relaxed text-body">{o.lines.map((l) => <span key={l} className="block">{l}</span>)}</p>
                            {o.phones.length > 0 && <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[16.5px]">{o.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} onClick={(e) => e.stopPropagation()} className="inline-flex items-center gap-1.5 whitespace-nowrap font-semibold text-heading"><Phone className="size-3.5" />{p.display}</a>)}</p>}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="relative min-h-[440px] overflow-hidden rounded-[32px] border border-line bg-soft lg:sticky lg:top-28 lg:h-[680px]">
              <AnimatePresence mode="wait">
                <motion.iframe key={office.id} title={`Map – ${office.title}`} src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease }} className="absolute inset-0 h-full w-full border-0" />
              </AnimatePresence>
              <a href={mapLink} target="_blank" rel="noopener noreferrer" className="absolute bottom-4 left-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-ink shadow-lift"><ExternalLink className="size-4" />Open in Google Maps</a>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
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