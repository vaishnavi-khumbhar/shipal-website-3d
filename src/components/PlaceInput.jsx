// Searchable port / airport field: type a city, port name or code and pick from the list.
// Shows the country flag and a Seaport / Airport tag once a place is picked, with a clear (×) button.
// Free text is still accepted, so a place missing from the list can be typed in full.
import { useId, useMemo, useRef, useState } from 'react';
import { Anchor, PlaneTakeoff, X } from 'lucide-react';

const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

// Country → ISO code, used for the flag images (emoji flags don't show on Windows).
const ISO = {
  Argentina: 'ar', Australia: 'au', Austria: 'at', Bahrain: 'bh', Bangladesh: 'bd', Belgium: 'be', Brazil: 'br', Cambodia: 'kh',
  Canada: 'ca', Chile: 'cl', China: 'cn', Colombia: 'co', Denmark: 'dk', Djibouti: 'dj', Egypt: 'eg', Ethiopia: 'et', France: 'fr',
  Germany: 'de', Ghana: 'gh', Greece: 'gr', 'Hong Kong': 'hk', India: 'in', Indonesia: 'id', Iran: 'ir', Iraq: 'iq', Israel: 'il',
  Italy: 'it', 'Ivory Coast': 'ci', Japan: 'jp', Jordan: 'jo', Kenya: 'ke', Kuwait: 'kw', Malaysia: 'my', Maldives: 'mv',
  Mauritius: 'mu', Mexico: 'mx', Morocco: 'ma', Myanmar: 'mm', Nepal: 'np', Netherlands: 'nl', 'New Zealand': 'nz', Nigeria: 'ng',
  Oman: 'om', Pakistan: 'pk', Panama: 'pa', Peru: 'pe', Philippines: 'ph', Poland: 'pl', Portugal: 'pt', Qatar: 'qa',
  'Saudi Arabia': 'sa', Singapore: 'sg', 'South Africa': 'za', 'South Korea': 'kr', Spain: 'es', 'Sri Lanka': 'lk', Sweden: 'se',
  Switzerland: 'ch', Taiwan: 'tw', Tanzania: 'tz', Thailand: 'th', Turkey: 'tr', UAE: 'ae', 'United Kingdom': 'gb',
  'United States': 'us', Vietnam: 'vn',
};
export function Flag({ country, className = '' }) {
  const iso = ISO[country];
  if (!iso) return null;
  return <img src={`https://flagcdn.com/w40/${iso}.png`} alt="" width="22" height="16" loading="lazy" className={`h-4 w-[22px] shrink-0 rounded-[3px] object-cover shadow-[0_0_0_1px_rgba(8,26,61,.08)] ${className}`} onError={(e) => { e.currentTarget.style.display = 'none'; }} />;
}

export default function PlaceInput({ value, onChange, places, kind = 'sea', placeholder, label: fieldLabel, invalid, className = '', inputClassName = '', id }) {
  const auto = useId();
  const inputId = id || auto;
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(0);
  const blurT = useRef();
  const Icon = kind === 'air' ? PlaneTakeoff : Anchor;
  const tag = kind === 'air' ? 'Airport' : 'Seaport';

  const list = useMemo(() => {
    const q = norm(value || '').trim();
    if (!q) return places.filter((p) => p.country === 'India').slice(0, 8);
    const scored = [];
    for (const p of places) {
      const code = p.code.toLowerCase();
      const name = norm(p.name);
      const country = norm(p.country);
      let s = -1;
      if (code === q) s = 0;
      else if (name.startsWith(q)) s = 1;
      else if (name.split(/[\s(/-]+/).some((w) => w.startsWith(q))) s = 2;
      else if (code.includes(q)) s = 3;
      else if (country.startsWith(q)) s = 4;
      if (s >= 0) scored.push([s, p]);
    }
    return scored.sort((a, b) => a[0] - b[0]).slice(0, 8).map((x) => x[1]);
  }, [value, places]);

  const label = (p) => `${p.name}, ${p.country} (${p.code})`;
  const picked = useMemo(() => places.find((p) => label(p) === value), [value, places]);
  const choose = (p) => { onChange(label(p)); setOpen(false); };

  const onKey = (e) => {
    if (!open && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { setOpen(true); return; }
    if (e.key === 'ArrowDown') { e.preventDefault(); setHi((h) => Math.min(h + 1, list.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setHi((h) => Math.max(h - 1, 0)); }
    else if (e.key === 'Enter' && open && list[hi]) { e.preventDefault(); choose(list[hi]); }
    else if (e.key === 'Escape') setOpen(false);
  };

  return (
    <div className={`relative ${className}`}>
      {picked
        ? <Flag country={picked.country} className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2" />
        : <Icon size={17} className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-sky-600" aria-hidden />}
      {fieldLabel && <label htmlFor={inputId} className="pointer-events-none absolute left-12 top-2 z-10 text-[11px] font-medium text-slate">{fieldLabel}</label>}
      <input
        id={inputId}
        role="combobox"
        aria-expanded={open && list.length > 0}
        aria-controls={`${inputId}-list`}
        aria-autocomplete="list"
        aria-invalid={invalid || undefined}
        autoComplete="off"
        value={picked ? `${picked.name}` : value || ''}
        placeholder={placeholder}
        onChange={(e) => { onChange(e.target.value); setOpen(true); setHi(0); }}
        onFocus={(e) => { clearTimeout(blurT.current); setOpen(true); if (picked) e.target.select(); }}
        onBlur={() => { blurT.current = setTimeout(() => setOpen(false), 120); }}
        onKeyDown={onKey}
        className={`field !pl-12 ${value ? '!pr-28' : ''} ${fieldLabel ? '!pb-2 !pt-6' : ''} ${invalid ? 'field-error' : ''} ${inputClassName}`}
      />
      {value && (
        <span className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-2">
          {picked && <span className="rounded-md bg-sky-50 px-2 py-0.5 text-[11px] font-semibold text-sky-600 ring-1 ring-sky/20">{tag}</span>}
          <button type="button" aria-label="Clear" onMouseDown={(e) => e.preventDefault()} onClick={() => { onChange(''); setOpen(true); }} className="grid size-7 place-items-center rounded-full text-slate transition hover:bg-mist hover:text-navy"><X size={15} /></button>
        </span>
      )}
      {open && list.length > 0 && (
        <ul id={`${inputId}-list`} role="listbox" className="absolute inset-x-0 top-full z-40 mt-2 max-h-80 overflow-auto rounded-2xl border border-navy/10 bg-white p-1.5 shadow-[0_30px_60px_-25px_rgba(8,26,61,.45)]">
          {!value && <li className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wider text-slate">Popular in India · type to search worldwide</li>}
          {list.map((p, i) => (
            <li
              key={p.code}
              role="option"
              aria-selected={i === hi}
              onMouseDown={(e) => { e.preventDefault(); choose(p); }}
              onMouseEnter={() => setHi(i)}
              className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 ${i === hi ? 'bg-sky-50' : ''}`}
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-mist"><Flag country={p.country} /></span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold text-navy">{p.name}</span>
                <span className="block text-xs text-slate">{p.country} · {tag}</span>
              </span>
              <span className="shrink-0 rounded-md bg-navy/5 px-2 py-1 font-mono text-xs font-semibold text-navy">{p.code}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}