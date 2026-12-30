import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, X, Send, Sparkles, Loader2, Info, ArrowRight } from 'lucide-react';
import { api, ApiUnavailable, searchKnowledge } from '../lib/api';
import { company, services, reefer } from '../data/content.js';
import { asset, ease } from './ui';
import { shouldNudge, markNudged, quoteUrl } from '../lib/enquiry';

const greeting = {
  role: 'assistant',
  content: "Hello! 👋\n\nWelcome to Shipal Line!\n\nLooking for reliable freight and shipping solutions? We're here to make your shipping experience simple and hassle-free.\n\nI'm here to help you with freight enquiries, shipment requirements and our logistics services.\n\nHow can I assist you today?",
  options: ['📦 Get a freight quote'],
};

/* ---------- Scripted replies for the quick-reply buttons ----------
   These answer instantly from Shipal's own information (no AI needed), then offer next steps. */
const WA = `https://wa.me/${company.whatsapp}`;
const ocean = services.find((x) => x.slug === 'ocean-freight');
const air = services.find((x) => x.slug === 'air-freight');
const TEAM = { label: 'WhatsApp our team', href: WA };
const SCRIPTS = [
  {
    match: /ocean|sea|fcl|lcl|समुद्र|जहाज/i,
    // Text comes straight from the website's Ocean Freight page (src/data/content.js)
    content: `🚢 ${ocean.name}\n\n${ocean.text}\n\n${ocean.intro}\n\n${ocean.sections.flatMap((s) => s.items).filter(([t]) => !/^(EXW|FOB|CIF)/.test(t)).map(([t, d]) => `• ${t} – ${d}`).join('\n')}`,
    options: ['📦 Get a freight quote'],
    link: '/services/ocean-freight', linkLabel: 'View Ocean Freight page',
  },
  {
    match: /air|flight|awb|हवाई|विमान/i,
    // Text comes straight from the website's Air Freight page (src/data/content.js)
    content: `✈️ ${air.name}\n\n${air.text}\n\n${air.sections.flatMap((s) => s.items).map(([t]) => `• ${t}`).join('\n')}`,
    options: ['📦 Get a freight quote'],
    link: '/services/air-freight', linkLabel: 'View Air Freight page',
  },
  {
    match: /reefer|temperature|cold|frozen|perishable/i,
    content: `❄️ ${reefer.name}\n\n${reefer.text}`,
    options: ['📦 Get a freight quote'],
  },
  {
    match: /track|status|where is my|shipment status|container number|bl number|ट्रॅक|ट्रैक/i,
    content: "📍 Track your shipment\n\nYou can check your shipment status on our Cargo Tracking page using your container number, BL number or AWB number.\n\nNeed help with a specific shipment? Share the number with our team on WhatsApp and we'll update you.",
    options: ['📦 Get a freight quote'],
    link: '/tracking', linkLabel: 'Open Cargo Tracking',
  },
  {
    match: /talk|team|call|contact|phone|number|whatsapp|human|person|बात|संपर्क/i,
    content: `📞 Talk to our team\n\nCall / WhatsApp: ${company.whatsappDisplay}\nEmail: ${company.email}\nHours: Monday – Saturday, 9:45 AM – 6:30 PM\n\nCorporate office: 509, Nirma Plaza, Marol, Andheri East, Mumbai.\n\nOur team usually replies within working hours.`,
    actions: [TEAM, { label: 'Email us', href: `mailto:${company.email}` }],
    options: ['📦 Get a freight quote'],
  },
]
const scriptFor = (t) => (/^📦|quote|price|rate|cost|charges|quotation|कोटेशन|भाव|रेट/i.test(t) ? null : SCRIPTS.find((x) => x.match.test(t)))

/* ---------- Guided quote: the assistant asks one question at a time ---------- */
const QUOTE_STEPS = [
  { key: 'mode', ask: "Great! Let's get your quote ready. 📦\n\nWhich service do you need?", options: ['Ocean – FCL (full container)', 'Ocean – LCL (part load)', 'Air freight', 'Reefer (temperature-controlled)', 'Not sure – please advise'] },
  { key: 'direction', ask: 'Is this an export from India or an import into India?', options: ['Export from India', 'Import into India'] },
  { key: 'from', ask: 'From which city or port will the cargo move? (e.g. Nhava Sheva, Mumbai, Chennai)' },
  { key: 'to', ask: 'And the destination city or port? (e.g. Port Klang, Ho Chi Minh, New York)' },
  { key: 'cargo', ask: 'What cargo are you shipping? (e.g. garments, machinery, spices, chemicals)' },
  { key: 'size', ask: 'Approximate quantity? Number of containers, or weight / volume.', options: ["1 × 20' container", "1 × 40' container", '2 or more containers', 'Less than 1 container'] },
  { key: 'when', ask: 'When will the cargo be ready?', options: ['This week', 'Within 2 weeks', 'This month', 'Just checking rates'] },
  { key: 'name', ask: 'Almost done! May I have your name and company name?' },
  { key: 'phone', ask: 'Your phone / WhatsApp number, so our team can share the quote with you?' },
]
const quoteSummary = (d) => [
  'New freight enquiry – Shipal website',
  `Service: ${d.mode}`, `Direction: ${d.direction}`, `From: ${d.from}`, `To: ${d.to}`,
  `Cargo: ${d.cargo}`, `Quantity: ${d.size}`, `Ready: ${d.when}`, `Name: ${d.name}`, `Phone: ${d.phone}`,
].join('\n')
const quoteLink = (d) => {
  const mode = /air/i.test(d.mode) ? 'air' : /reefer/i.test(d.mode) ? 'reefer' : 'sea'
  const q = new URLSearchParams({ mode, pol: d.from || '', pod: d.to || '', commodity: d.cargo || '', weight: d.size || '', notes: `${d.mode}; ${d.direction}; ready: ${d.when}` })
  return `/quote?${q}`
}

// Sent when a visitor starts the Shipment Enquiry Form but leaves without submitting it.
const enquiryNudge = () => ({
  role: 'assistant',
  nudge: true,
  content: "Hello!\n\nLooks like you were exploring vessel booking options with Shipal Line but couldn't complete your enquiry.\n\nNeed assistance with your cargo shipment?\nOur team is here to help you with your shipping requirements.\n\nComplete your enquiry here:",
  url: quoteUrl(),
  link: '/quote',
  linkLabel: 'Complete your enquiry',
  footer: 'Shipal Line - Your Trusted Shipping Partner.',
});

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([greeting]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [offline, setOffline] = useState(false);
  const [flow, setFlow] = useState(null); // guided quote: { step, data }
  const listRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const h = (e) => { setOpen(true); if (e.detail) setTimeout(() => send(e.detail), 250); };
    window.addEventListener('shipal:chat', h);
    return () => window.removeEventListener('shipal:chat', h);
  });
  // Unfinished enquiry → the assistant opens with a reminder (once per visit):
  // when the visitor leaves the quote page, moves to close the tab, or goes quiet on the form.
  const { pathname } = useLocation();
  const prevPath = useRef(pathname);
  const nudge = () => {
    if (!shouldNudge()) return;
    markNudged();
    setMsgs((m) => [...m, enquiryNudge()]);
    setOpen(true);
  };
  useEffect(() => {
    const left = prevPath.current === '/quote' && pathname !== '/quote';
    prevPath.current = pathname;
    if (left) { const t = setTimeout(nudge, 1500); return () => clearTimeout(t); }
  }, [pathname]);
  useEffect(() => {
    if (pathname !== '/quote') return;
    let idle;
    const reset = () => { clearTimeout(idle); idle = setTimeout(nudge, 90_000); };
    const exit = (e) => { if (!e.relatedTarget && e.clientY <= 0) nudge(); };
    reset();
    window.addEventListener('input', reset, true);
    window.addEventListener('click', reset, true);
    document.addEventListener('mouseout', exit);
    return () => { clearTimeout(idle); window.removeEventListener('input', reset, true); window.removeEventListener('click', reset, true); document.removeEventListener('mouseout', exit); };
  }, [pathname]);

  useEffect(() => { listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' }); }, [msgs, busy]);
  useEffect(() => { if (open) setTimeout(() => inputRef.current?.focus(), 400); }, [open]);

  const reply = (m, delay = 550) => {
    setBusy(true);
    setTimeout(() => { setMsgs((x) => [...x, { role: 'assistant', ...m }]); setBusy(false); }, delay);
  };

  function stepQuote(t) {
    const data = { ...flow.data, [QUOTE_STEPS[flow.step].key]: t };
    const n = flow.step + 1;
    if (n < QUOTE_STEPS.length) {
      setFlow({ step: n, data });
      const st = QUOTE_STEPS[n];
      reply({ content: st.ask, options: st.options });
      return;
    }
    setFlow(null);
    const summary = quoteSummary(data);
    reply({
      content: `Thank you, ${data.name.split(/[ ,]/)[0]}! 🙌 Here is your enquiry:\n\n${summary.split('\n').slice(1).join('\n')}\n\nTap "Send on WhatsApp" to share it with our team – we'll reply with the best rates during working hours (Mon – Sat, 9:45 AM – 6:30 PM). You can also complete the full enquiry form.`,
      actions: [
        { label: 'Send on WhatsApp', href: `${WA}?text=${encodeURIComponent(summary)}`, primary: true },
        { label: 'Complete enquiry form', to: quoteLink(data) },
      ],
    }, 700);
  }

  async function send(text) {
    const t = (text ?? input).trim();
    if (!t || busy) return;
    setInput('');
    const next = [...msgs, { role: 'user', content: t }];
    setMsgs(next);

    // 1) inside the guided quote → next question
    if (flow) {
      if (/^(cancel|stop|restart|exit)$/i.test(t)) { setFlow(null); reply({ content: 'No problem – the enquiry was cancelled. How else can I help you?', options: greeting.options }); return; }
      stepQuote(t);
      return;
    }
    // 2) quote request → start the guided quote
    if (/^📦|get a (freight )?quote|need a quote|quotation|price|rate|cost|charges|कोटेशन|भाव|रेट/i.test(t)) {
      setFlow({ step: 0, data: {} });
      reply({ content: QUOTE_STEPS[0].ask, options: QUOTE_STEPS[0].options });
      return;
    }
    // 3) quick-reply topics → instant scripted answer
    const sc = scriptFor(t);
    if (sc && t.length < 60) { reply({ content: sc.content, options: sc.options, actions: sc.actions, link: sc.link, linkLabel: sc.linkLabel }); return; }

    // 4) anything else → AI assistant (falls back to verified answers when offline)
    setBusy(true);
    try {
      const { reply: answer } = await api.chat(next.filter((m) => m !== greeting && !m.nudge).map(({ role, content }) => ({ role, content })));
      setOffline(false);
      setMsgs((m) => [...m, { role: 'assistant', content: answer, options: ['📦 Get a freight quote'] }]);
    } catch (e) {
      if (!(e instanceof ApiUnavailable)) console.warn(e);
      setOffline(true);
      const all = searchKnowledge(t, 2);
      const hits = all.filter((h) => h.score >= all[0]?.score);
      const wantsQuote = /quote|price|rate|cost|charges|quotation/i.test(t);
      setMsgs((m) => [...m, {
        role: 'assistant', local: true,
        content: hits.length
          ? hits[0].a
          : `I couldn't find that in Shipal's verified information. Our team can help directly — email ${company.email} or call / WhatsApp ${company.whatsappDisplay} (Mon–Sat, 9:45 AM – 6:30 PM).`,
        link: wantsQuote ? '/quote' : hits.find((h) => h.link)?.link,
        options: ['📦 Get a freight quote'],
      }]);
    } finally { setBusy(false); }
  }

  return (
    <>
      <motion.button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close Shipal assistant' : 'Open Shipal assistant'}
        initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 1.6, type: 'spring', stiffness: 260, damping: 18 }}
        className="fixed bottom-4 right-4 z-[60] grid place-items-center rounded-full bg-brand text-white shadow-glow transition hover:scale-105 sm:bottom-6 sm:right-6"
        style={{ width: 60, height: 60 }}
      >
        {!open && <span className="absolute -right-1 -top-1 rounded-full bg-white px-1.5 py-0.5 text-[11px] font-bold leading-none text-navy shadow ring-1 ring-navy/10" aria-hidden>AI</span>}
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={open ? 'x' : 'c'} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.25 }}>
            {open ? <X className="size-6" /> : <Bot className="size-7" />}
          </motion.span>
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog" aria-label="Shipal Logistics Assistant"
            initial={{ opacity: 0, y: 24, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.4, ease }}
            style={{ transformOrigin: 'bottom right' }}
            className="fixed inset-x-2 bottom-[84px] z-[60] flex max-h-[min(680px,calc(100dvh-100px))] flex-col overflow-hidden rounded-3xl bg-white shadow-[0_30px_80px_-20px_rgb(16_29_73/0.45)] ring-1 ring-black/5 sm:inset-x-auto sm:bottom-24 sm:right-6 sm:w-[400px]"
          >
            <header className="relative flex items-center gap-3 border-b border-line bg-white px-5 py-4 text-ink">
              <span className="relative grid size-11 place-items-center rounded-2xl bg-mist"><img src={asset('brand/favicon.png')} alt="" className="size-7" /></span>
              <div className="min-w-0 flex-1">
                <p className="font-display font-bold">Shipal Assistant</p>
                <p className="flex items-center gap-1.5 text-xs text-muted"><Sparkles className="size-3" />{offline ? 'Verified answers mode' : 'AI logistics assistant'}</p>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close" className="grid size-10 place-items-center rounded-full hover:bg-soft"><X className="size-5" /></button>
            </header>

            {offline && (
              <p className="flex gap-2 border-b border-line bg-mist px-4 py-2.5 text-xs leading-relaxed text-muted">
                <Info className="mt-0.5 size-3.5 shrink-0 text-brand" />
                The AI service isn't connected on this deployment, so replies come only from Shipal's verified website information.
              </p>
            )}

            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-soft px-4 py-5" aria-live="polite">
              {msgs.map((m, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease }} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[86%] whitespace-pre-line rounded-2xl px-4 py-3 text-[16px] leading-relaxed ${m.role === 'user' ? 'rounded-br-md bg-brand text-white' : 'rounded-bl-md bg-white text-ink shadow-soft'}`}>
                    {m.content}
                    {m.nudge ? (
                      <>
                        <Link to={m.link} onClick={() => setOpen(false)} className="mt-2 block break-all font-semibold text-brand underline underline-offset-2">{m.url}</Link>
                        <Link to={m.link} onClick={() => setOpen(false)} className="mt-3 flex w-fit items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5">{m.linkLabel} <ArrowRight className="size-4" /></Link>
                        <p className="mt-3 border-t border-line pt-2 text-sm font-semibold text-navy">{m.footer}</p>
                      </>
                    ) : m.link && <Link to={m.link} onClick={() => setOpen(false)} className="mt-2 flex items-center gap-1 font-semibold text-brand">{m.linkLabel || 'Open page'} <ArrowRight className="size-4" /></Link>}
                    {m.actions && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {m.actions.map((a) => {
                          const cls = `flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5 ${a.primary || /whatsapp/i.test(a.label) ? 'bg-[#25D366] text-white shadow-[0_8px_20px_-8px_rgba(37,211,102,.8)]' : 'bg-brand text-white shadow-glow'}`
                          return a.to
                            ? <Link key={a.label} to={a.to} onClick={() => setOpen(false)} className={cls}>{a.label} <ArrowRight className="size-4" /></Link>
                            : <a key={a.label} href={a.href} target="_blank" rel="noopener noreferrer" className={cls}>{a.label} <ArrowRight className="size-4" /></a>
                        })}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
              {/* quick replies for the latest assistant message */}
              {!busy && msgs.at(-1)?.role === 'assistant' && msgs.at(-1)?.options && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease }} className="flex flex-wrap gap-2 pt-1">
                  {msgs.at(-1).options.map((c) => <button key={c} onClick={() => send(c)} className="rounded-full border border-brand/25 bg-white px-3.5 py-2 text-left text-sm font-medium text-ink transition hover:border-brand hover:bg-brand hover:text-white">{c}</button>)}
                </motion.div>
              )}
              {busy && (
                <div className="flex w-16 items-center justify-center gap-1 rounded-2xl rounded-bl-md bg-white px-4 py-4 shadow-soft">
                  {[0, 1, 2].map((d) => <motion.span key={d} className="size-1.5 rounded-full bg-brand" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: d * 0.15 }} />)}
                </div>
              )}
            </div>

            <form onSubmit={(e) => { e.preventDefault(); send(); }} className="flex items-center gap-2 border-t border-line bg-white p-3">
              <label htmlFor="chat-in" className="sr-only">Message</label>
              <input id="chat-in" ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} placeholder={flow ? 'Type your answer…' : 'Ask about shipping, quotes, tracking…'} className="min-w-0 flex-1 rounded-full bg-soft px-4 py-3 text-[17px] outline-none focus:ring-2 focus:ring-brand/30" />
              <button disabled={busy || !input.trim()} aria-label="Send" className="grid size-12 shrink-0 place-items-center rounded-full bg-brand text-white transition disabled:opacity-40">
                {busy ? <Loader2 className="size-5 animate-spin" /> : <Send className="size-5" />}
              </button>
            </form>
            <p className="bg-white px-4 pb-3 text-center text-[12px] text-slate-400">Guidance only — rates and timelines are confirmed by Shipal's team.</p>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}

export const openChat = (msg) => window.dispatchEvent(new CustomEvent('shipal:chat', { detail: msg }));