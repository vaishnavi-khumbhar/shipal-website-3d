import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, Plus, MessageSquareText, Mail } from 'lucide-react';
import { faqs as allFaqs, company } from '../data/content.js';
import { searchKnowledge } from '../lib/api';
import { openChat } from './ChatWidget';
import { ease } from './ui';

export function Accordion({ items, defaultOpen = 0 }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-white">
      {items.map((f, i) => (
        <div key={f.q} className={`relative transition-colors duration-500 ${open === i ? 'bg-mist/50' : 'hover:bg-soft/60'}`}>
          <span aria-hidden className={`absolute left-0 top-0 h-full w-1 origin-top bg-gradient-to-b from-brand to-sky transition-transform duration-500 ${open === i ? 'scale-y-100' : 'scale-y-0'}`} />
          <h3>
            <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="group flex w-full items-center justify-between gap-6 px-5 py-5 text-left font-sans text-[17px] font-semibold leading-snug text-ink transition hover:text-heading sm:px-7 sm:text-[18px]">
              <span className="flex items-start gap-4"><span className={`mt-0.5 font-display text-[15px] font-bold transition-colors ${open === i ? 'text-sky' : 'text-heading/50 group-hover:text-heading'}`}>{String(i + 1).padStart(2, '0')}</span><span>{f.q}</span></span>
              <span className={`grid size-9 shrink-0 place-items-center rounded-full transition-all duration-300 ${open === i ? 'rotate-45 bg-brand text-white' : 'bg-mist text-heading'}`}><Plus className="size-4" /></span>
            </button>
          </h3>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease }} className="overflow-hidden">
                <p className="px-5 pb-6 pl-[52px] text-[16.5px] leading-relaxed text-body sm:px-7 sm:pl-[64px]">{f.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export default function FaqSearch({ items = allFaqs }) {
  const [q, setQ] = useState('');
  const results = useMemo(() => {
    if (!q.trim()) return items;
    const hits = searchKnowledge(q, 6).map((h) => h.q);
    return items.filter((f) => hits.includes(f.q)).sort((a, b) => hits.indexOf(a.q) - hits.indexOf(b.q));
  }, [q, items]);

  return (
    <div>
      <div className="relative">
        <Search className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-heading" />
        <label htmlFor="faq-q" className="sr-only">Search questions</label>
        <input id="faq-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ask in your own words, e.g. “how long does sea shipping take?”" className="field !rounded-full !py-4 !pl-13 shadow-soft" style={{ paddingLeft: 52 }} />
      </div>
      <div className="mt-6">
        {results.length ? (
          <Accordion key={q ? 'r' : 'a'} items={results} defaultOpen={q ? 0 : -1} />
        ) : (
          <div className="rounded-3xl border border-dashed border-brand/40 bg-mist p-8 text-center">
            <p className="font-display text-lg font-bold text-navy">We don't have a verified answer for that yet.</p>
            <p className="mt-2 text-muted">Rather than guess, our enquiry team will answer it for you.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              <a href={`mailto:${company.email}?subject=${encodeURIComponent('Question: ' + q)}`} className="inline-flex min-h-11 items-center gap-2 rounded-full btn-logo px-5 font-semibold text-white"><Mail className="size-4" />Email the team</a>
              <button onClick={() => openChat(q)} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-white px-5 font-semibold text-navy"><MessageSquareText className="size-4" />Ask the assistant</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}