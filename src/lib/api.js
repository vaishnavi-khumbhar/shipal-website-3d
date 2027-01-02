import { faqs, services, offices, company } from '../data/content.js';

const BASE = import.meta.env.VITE_API_BASE || '';

export class ApiUnavailable extends Error {}

async function call(path, opts = {}) {
  let res;
  try {
    res = await fetch(`${BASE}/api${path}`, {
      ...opts,
      headers: { 'Content-Type': 'application/json', ...(opts.headers || {}) },
    });
  } catch {
    throw new ApiUnavailable('network');
  }
  const type = res.headers.get('content-type') || '';
  if (!type.includes('application/json')) throw new ApiUnavailable('no-api');
  const data = await res.json();
  if (res.status === 503 || res.status === 501) throw new ApiUnavailable(data.error || 'not-configured');
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

/* ---------- Email fallback (no server needed) ----------
   FormSubmit (formsubmit.co) emails every enquiry to company.email. The very first enquiry
   sends an "Activate form" email to that inbox — click Activate once, then all enquiries arrive. */
const LABELS = {
  serviceLabel: 'Shipment mode', pol: 'Port of loading (POL)', pod: 'Port of discharge (POD)', finalDest: 'Final destination',
  ready: 'Cargo ready date', container: 'Type of container', commodity: 'Commodity', cargoType: 'Cargo type',
  weight: 'Cargo weight (MT)', containers: 'No. of containers', freeDays: 'Detention free days',
  name: 'Name', company: 'Company name', email: 'Email', mobile: 'Mobile no.', phone: 'Phone',
  subject: 'Subject', message: 'Message', notes: 'Additional notes', summary: 'AI summary',
};
async function emailViaFormSubmit(p) {
  if (p.website) return { ok: true }; // honeypot: bots fill this hidden field
  const isContact = p.type === 'contact';
  const subject = isContact
    ? `Website enquiry – ${p.subject || p.name || ''}`
    : `Shipment enquiry – ${p.serviceLabel || ''} – ${p.pol || ''} to ${p.pod || ''}`;
  const body = { _subject: subject, _template: 'table', _captcha: 'false', _replyto: p.email };
  for (const [k, v] of Object.entries(p)) {
    if (!v || ['website', 'consent', 'type', 'mode'].includes(k)) continue;
    body[LABELS[k] || k] = String(v);
  }
  let res;
  try {
    res = await fetch(`https://formsubmit.co/ajax/${company.email}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    });
  } catch (err) {
    throw new ApiUnavailable(`formsubmit unreachable (${err?.message || 'network'})`);
  }
  const raw = await res.text();
  let data = {};
  try { data = JSON.parse(raw); } catch { /* not JSON */ }
  if (!res.ok || String(data.success) !== 'true') throw new ApiUnavailable(data.message || `formsubmit HTTP ${res.status}: ${raw.slice(0, 120)}`);
  return { ok: true };
}

export const api = {
  chat: (messages, mode = 'assistant') => call('/chat', { method: 'POST', body: JSON.stringify({ messages, mode }) }),
  // Quote & contact forms: our own server first; if it isn't connected (e.g. GitHub Pages),
  // the enquiry is emailed through FormSubmit straight to company.email.
  quote: async (payload) => {
    try {
      return await call('/quote', { method: 'POST', body: JSON.stringify(payload) });
    } catch (e) {
      if (!(e instanceof ApiUnavailable)) throw e;
      return emailViaFormSubmit(payload);
    }
  },
  track: (id) => call(`/track?id=${encodeURIComponent(id)}`),
  health: () => call('/health'),
};

/* ---------- Local search over VERIFIED content (no AI, no invention) ---------- */
const stop = new Set('a an the is are do does i my me we you your to of for and or in on with can how what which where when it be this that at from about please'.split(' '));
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter((w) => w && !stop.has(w)).map((w) => w.replace(/(ing|es|s)$/, ''));

const corpus = [
  ...faqs.map((f) => ({ q: f.q, a: f.a, text: `${f.q} ${f.q} ${f.tags} ${f.a}` })),
  ...services.filter((s) => ['ocean-freight', 'air-freight'].includes(s.slug)).map((s) => ({ q: s.name, a: `${s.text} Learn more on our ${s.name} page.`, link: `/services/${s.slug}`, text: `${s.name} ${s.name} ${s.slug} ${s.text}` })),
  { q: 'Contact details', a: `Email ${company.email}. ${offices.map((o) => `${o.title}: ${o.lines.join(' ')}${o.phones.length ? ' — ' + o.phones.map((p) => p.display).join(', ') : ''}`).join(' | ')}`, text: 'contact phone number email address office call' },
];

export function searchKnowledge(query, limit = 3) {
  const q = norm(query);
  if (!q.length) return [];
  return corpus
    .map((d) => {
      const t = norm(d.text);
      const score = q.reduce((s, w) => s + (t.includes(w) ? 2 : t.some((x) => x.startsWith(w) || w.startsWith(x)) ? 1 : 0), 0) / q.length;
      return { ...d, score };
    })
    .filter((d) => d.score >= 0.5)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}