// Tracks an unfinished Shipment Enquiry Form in this browser tab, so the
// assistant can nudge the visitor to finish it (and their details are kept).
const KEY = 'shipal:enquiry';
const NUDGED = 'shipal:enquiry-nudged';

const read = () => {
  try { return JSON.parse(sessionStorage.getItem(KEY)) || null; } catch { return null; }
};

// Fields that show the visitor has really started the enquiry.
const MEANINGFUL = ['pol', 'pod', 'commodity', 'weight', 'name', 'email', 'mobile', 'company'];

export function saveDraft(d) {
  try {
    if (!MEANINGFUL.some((k) => String(d[k] ?? '').trim())) return;
    const { consent, website, ...rest } = d;
    sessionStorage.setItem(KEY, JSON.stringify({ draft: rest, done: false, at: Date.now() }));
  } catch { /* storage unavailable */ }
}

export function loadDraft() {
  const s = read();
  return s && !s.done ? s.draft : null;
}

export function markDone() {
  try { sessionStorage.setItem(KEY, JSON.stringify({ done: true, at: Date.now() })); } catch { /* ignore */ }
}

// True when an enquiry was started, not sent, and we haven't nudged yet this session.
export function shouldNudge() {
  const s = read();
  let nudged = false;
  try { nudged = sessionStorage.getItem(NUDGED) === '1'; } catch { /* ignore */ }
  return !!(s && !s.done && !nudged);
}

export function markNudged() {
  try { sessionStorage.setItem(NUDGED, '1'); } catch { /* ignore */ }
}

// Full link to the enquiry form, for the assistant's message.
export function quoteUrl() {
  const { origin, pathname } = window.location;
  if (import.meta.env.VITE_ROUTER === 'hash') return `${origin}${pathname}#/quote`;
  return new URL(`${import.meta.env.BASE_URL.replace(/^\.\//, '/')}quote`, origin).href;
}