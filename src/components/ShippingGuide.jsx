import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Ship, Plane, Truck, Compass, RotateCcw, MessageSquareText, ArrowRight, ArrowLeft, MapPin, Route, Globe2, Package, Boxes, Container, Zap, Scale, PiggyBank, PackageOpen, Timer, Gem, Check } from 'lucide-react';
import { Button, ease } from './ui';
import { openChat } from './ChatWidget';

const questions = [
  { id: 'route', q: 'Where is the cargo going?', opts: [['domestic', 'Within India'], ['regional', 'Neighbouring country by land'], ['overseas', 'Overseas / another continent']] },
  { id: 'size', q: 'How big is the shipment?', opts: [['small', 'Small – a few cartons or pallets'], ['medium', 'Medium – several pallets'], ['large', 'Large – full container or more']] },
  { id: 'priority', q: 'What matters most?', opts: [['speed', 'Speed'], ['balance', 'A balance of speed & cost'], ['cost', 'Lowest cost']] },
  { id: 'cargo', q: 'What kind of cargo?', opts: [['general', 'General cargo'], ['urgent', 'Urgent or perishable'], ['value', 'High value / delicate']] },
];

const optIcon = { domestic: MapPin, regional: Route, overseas: Globe2, small: Package, medium: Boxes, large: Container, speed: Zap, balance: Scale, cost: PiggyBank, general: PackageOpen, urgent: Timer, value: Gem };

const modes = {
  ocean: { name: 'Ocean Freight', icon: Ship, to: '/services/ocean-freight', why: 'Well suited to larger volumes and international lanes where economy matters more than speed.' },
  air: { name: 'Air Freight', icon: Plane, to: '/services/air-freight', why: 'Best for urgent, time-sensitive or high-value goods travelling long distances.' },
  road: { name: 'Road Transport', icon: Truck, to: '/services/road-transport', why: 'Flexible for domestic and cross-border ground movements, and for first/last mile.' },
};

function score(a) {
  const s = { ocean: 0, air: 0, road: 0 };
  if (a.route === 'domestic') { s.road += 4; s.air += 1; }
  if (a.route === 'regional') { s.road += 3; s.ocean += 1; s.air += 1; }
  if (a.route === 'overseas') { s.ocean += 3; s.air += 3; s.road -= 3; }
  if (a.size === 'small') { s.air += 2; s.road += 1; }
  if (a.size === 'medium') { s.ocean += 1; s.road += 1; s.air += 1; }
  if (a.size === 'large') { s.ocean += 3; s.road += 1; s.air -= 1; }
  if (a.priority === 'speed') { s.air += 3; s.road += 1; }
  if (a.priority === 'balance') { s.road += 1; s.ocean += 1; s.air += 1; }
  if (a.priority === 'cost') { s.ocean += 3; s.road += 2; s.air -= 1; }
  if (a.cargo === 'urgent') { s.air += 3; s.road += 1; }
  if (a.cargo === 'value') { s.air += 2; }
  if (a.cargo === 'general') { s.ocean += 1; s.road += 1; }
  const max = Math.max(...Object.values(s), 1);
  return Object.entries(s).map(([k, v]) => ({ k, v, pct: Math.max(8, Math.round((Math.max(v, 0) / max) * 100)) })).sort((x, y) => y.v - x.v);
}

export default function ShippingGuide() {
  const [ans, setAns] = useState({});
  const [cur, setCur] = useState(0);
  const [dir, setDir] = useState(1);
  const done = questions.every((q) => ans[q.id]);
  const count = Object.keys(ans).length;
  const live = useMemo(() => (count ? score(ans) : ['ocean', 'air', 'road'].map((k) => ({ k, v: 0, pct: 34 }))), [ans, count]);
  const result = done ? live : null;
  const label = (id) => questions.find((q) => q.id === id).opts.find((o) => o[0] === ans[id])?.[1];
  const q = questions[cur];

  const pick = (v) => {
    const next = { ...ans, [q.id]: v };
    setAns(next);
    if (cur < questions.length - 1) setTimeout(() => { setDir(1); setCur((c) => Math.min(c + 1, questions.length - 1)); }, 380);
    else setTimeout(() => { setDir(1); setCur(questions.length); }, 380);
  };
  const goTo = (n) => { setDir(n > cur ? 1 : -1); setCur(n); };
  const reset = () => { setAns({}); setDir(-1); setCur(0); };

  return (
    <div className="relative overflow-hidden rounded-[36px] border border-line bg-white shadow-[0_40px_90px_-40px_rgb(60_65_130/.35)]">
      <div className="grid lg:grid-cols-[1.15fr_1fr]">
        {/* LEFT: one question at a time */}
        <div className="flex min-h-[460px] flex-col p-6 sm:p-10">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <motion.span animate={{ rotate: [0, 18, -12, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} className="grid size-12 place-items-center rounded-2xl bg-brand text-white shadow-glow"><Compass className="size-5" /></motion.span>
              <div>
                <h3 className="text-2xl font-bold leading-none">Shipping Guide</h3>
                <p className="mt-1 text-sm text-muted">Four quick questions · guidance, not a commitment</p>
              </div>
            </div>
            {count > 0 && <button type="button" onClick={reset} className="hidden items-center gap-1.5 text-sm font-medium text-muted transition hover:text-heading sm:inline-flex"><RotateCcw className="size-4" />Reset</button>}
          </div>

          {/* progress */}
          <div className="mt-8 flex items-center gap-2">
            {questions.map((qq, k) => (
              <button key={qq.id} type="button" onClick={() => (ans[qq.id] || k <= count) && goTo(k)} aria-label={`Question ${k + 1}`} className="group flex-1 py-2">
                <span className="block h-1.5 overflow-hidden rounded-full bg-line">
                  <motion.span className="block h-full rounded-full bg-gradient-to-r from-brand to-sky" initial={false} animate={{ width: ans[qq.id] ? '100%' : k === cur ? '35%' : '0%' }} transition={{ duration: 0.6, ease }} />
                </span>
              </button>
            ))}
          </div>
          <p className="mt-1 text-xs font-semibold uppercase tracking-[.16em] text-muted">{done && cur >= questions.length ? 'All answered' : `Step ${Math.min(cur, questions.length - 1) + 1} of ${questions.length}`}</p>

          <div className="relative mt-6 flex-1">
            <AnimatePresence mode="wait" custom={dir}>
              {cur < questions.length ? (
                <motion.div key={q.id} custom={dir} initial="in" animate="c" exit="out"
                  variants={{ in: (d) => ({ opacity: 0, x: d * 50 }), c: { opacity: 1, x: 0, transition: { duration: 0.5, ease, staggerChildren: 0.07 } }, out: (d) => ({ opacity: 0, x: d * -50, transition: { duration: 0.25 } }) }}>
                  <p className="font-display text-[28px] font-bold leading-tight text-heading sm:text-[34px]">{q.q}</p>
                  <div className="mt-6 grid gap-3">
                    {q.opts.map(([v, l]) => {
                      const on = ans[q.id] === v; const I = optIcon[v];
                      return (
                        <motion.button key={v} type="button" aria-pressed={on} onClick={() => pick(v)}
                          variants={{ in: { opacity: 0, y: 14 }, c: { opacity: 1, y: 0 } }} whileHover={{ x: 6 }} whileTap={{ scale: 0.98 }}
                          className={`group flex items-center gap-4 rounded-2xl border p-3.5 pr-5 text-left transition-colors duration-300 ${on ? 'border-brand bg-brand text-white shadow-glow' : 'border-line bg-white text-ink hover:border-brand/50 hover:bg-mist/40'}`}>
                          <span className={`grid size-11 shrink-0 place-items-center rounded-xl transition ${on ? 'bg-white/15 text-white' : 'bg-mist text-heading group-hover:bg-brand group-hover:text-white'}`}><I className="size-5" /></span>
                          <span className="flex-1 text-[16px] font-semibold">{l}</span>
                          <span className={`grid size-6 place-items-center rounded-full border transition ${on ? 'border-white bg-white text-brand' : 'border-line'}`}>{on && <Check className="size-3.5" />}</span>
                        </motion.button>
                      );
                    })}
                  </div>
                </motion.div>
              ) : (
                <motion.div key="recap" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.5, ease }}>
                  <p className="font-display text-[28px] font-bold leading-tight text-heading sm:text-[34px]">Your shipment</p>
                  <ul className="mt-5 grid gap-2.5">
                    {questions.map((qq, k) => { const I = optIcon[ans[qq.id]]; return (
                      <li key={qq.id} className="flex items-center gap-3 rounded-2xl bg-soft px-4 py-3">
                        <span className="grid size-9 place-items-center rounded-xl bg-white text-heading shadow-soft"><I className="size-4" /></span>
                        <span className="min-w-0 flex-1"><span className="block text-xs text-muted">{qq.q}</span><span className="block truncate text-[15px] font-semibold text-ink">{label(qq.id)}</span></span>
                        <button type="button" onClick={() => goTo(k)} className="text-sm font-semibold text-heading hover:underline">Change</button>
                      </li>
                    ); })}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <button type="button" onClick={() => goTo(Math.max(0, cur - 1))} disabled={cur === 0} className="inline-flex items-center gap-2 text-sm font-semibold text-heading transition disabled:opacity-0"><ArrowLeft className="size-4" />Back</button>
            {count > 0 && <button type="button" onClick={reset} className="inline-flex items-center gap-1.5 text-sm font-medium text-muted sm:hidden"><RotateCcw className="size-4" />Reset</button>}
          </div>
        </div>

        {/* RIGHT: live match */}
        <div className="relative isolate flex flex-col overflow-hidden bg-gradient-to-br from-white via-white to-white p-6 sm:p-10 lg:border-l lg:border-line">
          <div className="absolute inset-0 -z-10 dotgrid opacity-60" />
          <div className="flex items-center gap-2 text-sm font-semibold text-heading">
            <span className="relative flex size-2.5"><span className="absolute inset-0 animate-ping rounded-full bg-sky" /><span className="relative size-2.5 rounded-full bg-sky" /></span>
            {result ? 'Suggested starting point' : 'Live match — updates as you answer'}
          </div>

          <div className="mt-6 grid gap-3">
            {live.map((r, i) => {
              const m = modes[r.k]; const I = m.icon; const top = result && i === 0;
              return (
                <motion.div key={r.k} layout transition={{ layout: { duration: 0.6, ease } }}
                  className={`relative overflow-hidden rounded-2xl border p-4 transition-colors duration-500 ${top ? 'border-brand bg-white shadow-[0_24px_50px_-20px_rgb(60_65_130/.5)]' : 'border-white bg-white/70 backdrop-blur'}`}>
                  <div className="flex items-center gap-3">
                    <motion.span animate={top ? { rotate: [0, -8, 8, 0] } : {}} transition={{ duration: 1.2, repeat: top ? Infinity : 0, repeatDelay: 2 }} className={`grid size-11 place-items-center rounded-xl ${top ? 'bg-brand text-white' : 'bg-mist text-heading'}`}><I className="size-5" /></motion.span>
                    <span className="flex-1 font-display text-xl font-bold text-heading">{m.name}</span>
                    {result && <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${top ? 'bg-sky text-white' : 'bg-soft text-muted'}`}>{top ? 'Best fit' : r.pct > 60 ? 'Alternative' : 'Less suited'}</span>}
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-line">
                    <motion.div className="h-full rounded-full bg-gradient-to-r from-brand to-sky" initial={false} animate={{ width: `${r.pct}%` }} transition={{ duration: 0.9, ease }} />
                  </div>
                  <AnimatePresence>{top && <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden pt-3 text-[14.5px] leading-relaxed text-body">{m.why}</motion.p>}</AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {result ? (
              <motion.div key="cta" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease, delay: 0.3 }} className="mt-auto pt-6">
                <div className="flex flex-wrap gap-2">
                  <Button to={`/quote?mode=${result[0].k}`} className="!min-h-11 !px-5 !text-sm">Get a quote</Button>
                  <button type="button" onClick={() => openChat(`My shipment: ${label('route')}, ${label('size')}, priority: ${label('priority')}, cargo: ${label('cargo')}. Can you explain whether ${modes[result[0].k].name} is right for me?`)} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-white px-4 text-sm font-semibold text-heading transition hover:border-brand"><MessageSquareText className="size-4" />Ask the assistant</button>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-muted">General guidance based on your answers — not a delivery-time or pricing commitment. Shipal's team confirms the best option after reviewing your shipment.</p>
              </motion.div>
            ) : (
              <motion.div key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-auto flex items-center gap-3 pt-6 text-sm text-muted">
                {count} of {questions.length} answered — pick an option to see the match change.
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}