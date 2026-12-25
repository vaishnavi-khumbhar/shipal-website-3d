// Shipal website API — keeps all secrets on the server.
// Endpoints: GET /api/health · POST /api/chat · POST /api/quote · GET /api/track
import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import { rateLimit } from 'express-rate-limit';
import nodemailer from 'nodemailer';
import multer from 'multer';
import { systemPrompt } from './knowledge.js';
import { trackingConfigured, trackShipment } from './tracking.js';

const app = express();
const PORT = process.env.PORT || 8787;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.disable('x-powered-by');
app.use(express.json({ limit: '50kb' }));
if (process.env.ALLOWED_ORIGIN) app.use('/api', cors({ origin: process.env.ALLOWED_ORIGIN.split(',') }));
app.use('/api/', rateLimit({ windowMs: 60_000, limit: 30, standardHeaders: true, legacyHeaders: false }));

const aiReady = () => !!process.env.ANTHROPIC_API_KEY;
const mailReady = () => !!(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
const clean = (v, n = 2000) => String(v ?? '').replace(/[<>]/g, '').slice(0, n).trim();

app.get('/api/health', (_req, res) => res.json({ ok: true, ai: aiReady(), email: mailReady(), tracking: trackingConfigured() }));

/* ---------- AI assistant ---------- */
app.post('/api/chat', async (req, res) => {
  if (!aiReady()) return res.status(503).json({ error: 'ai-not-configured' });
  const msgs = Array.isArray(req.body?.messages) ? req.body.messages.slice(-12) : [];
  const messages = msgs
    .filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .map((m) => ({ role: m.role, content: clean(m.content, 4000) }));
  while (messages.length && messages[0].role !== 'user') messages.shift();
  if (!messages.length) return res.status(400).json({ error: 'empty' });
  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': process.env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model: process.env.AI_MODEL || 'claude-haiku-5-5', max_tokens: 600, system: systemPrompt, messages }),
    });
    const data = await r.json();
    if (!r.ok) { console.error('AI error', data); return res.status(502).json({ error: 'ai-error' }); }
    res.json({ reply: data.content?.map((c) => c.text || '').join('').trim() });
  } catch (e) {
    console.error(e); res.status(502).json({ error: 'ai-error' });
  }
});

/* ---------- Quote & contact enquiries ---------- */
const transporter = mailReady()
  ? nodemailer.createTransport({ host: process.env.SMTP_HOST, port: Number(process.env.SMTP_PORT || 587), secure: process.env.SMTP_SECURE === 'true', auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } })
  : null;

app.post('/api/quote', async (req, res) => {
  const b = req.body || {};
  if (b.website) return res.json({ ok: true }); // honeypot – silently drop bots
  if (!clean(b.name) || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(b.email || '')) return res.status(400).json({ error: 'invalid' });
  if (!transporter) return res.status(503).json({ error: 'email-not-configured' });
  const isContact = b.type === 'contact';
  const rows = Object.entries(b)
    .filter(([k, v]) => v && !['website', 'consent', 'type', 'summary'].includes(k))
    .map(([k, v]) => `<tr><td style="padding:6px 12px;color:#5B6779">${clean(k, 60)}</td><td style="padding:6px 12px;color:#202B3C"><b>${clean(v)}</b></td></tr>`).join('');
  const subject = isContact
    ? `Website enquiry – ${clean(b.subject || b.name, 120)}`
    : `Quote request – ${clean(b.serviceLabel, 40)} – ${clean(b.originCity, 40)} → ${clean(b.destCity, 40)}`;
  try {
    await transporter.sendMail({
      from: process.env.MAIL_FROM, to: process.env.QUOTE_TO_EMAIL || 'importgroup@shipal.in', replyTo: clean(b.email, 200), subject,
      html: `<h2 style="font-family:sans-serif;color:#172B75">${subject}</h2>${b.summary ? `<p style="white-space:pre-line;background:#F2F8FC;padding:12px;border-radius:8px"><b>AI summary</b><br>${clean(b.summary, 3000)}</p>` : ''}<table style="font-family:sans-serif;border-collapse:collapse">${rows}</table>`,
    });
    // confirmation to the customer
    await transporter.sendMail({
      from: process.env.MAIL_FROM, to: clean(b.email, 200), subject: 'We received your enquiry – Shipal',
      html: `<p style="font-family:sans-serif">Dear ${clean(b.name, 80)},</p><p style="font-family:sans-serif">Thank you for contacting Shipal. Our team will review your ${isContact ? 'message' : 'shipment details'} and get back to you. Office hours: Monday–Saturday, 9:45 AM–6:30 PM.</p><p style="font-family:sans-serif">— Team Shipal<br>importgroup@shipal.in · +022-44553345</p>`,
    }).catch(() => {});
    res.json({ ok: true });
  } catch (e) {
    console.error(e); res.status(502).json({ error: 'send-failed' });
  }
});

/* ---------- Careers (resume upload) ---------- */
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, f, cb) => cb(null, /\.(pdf|doc|docx)$/i.test(f.originalname)) });
app.post('/api/career', upload.single('resume'), async (req, res) => {
  const b = req.body || {};
  if (!clean(b.first) || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(b.email || '') || !req.file) return res.status(400).json({ error: 'invalid' });
  if (!transporter) return res.status(503).json({ error: 'email-not-configured' });
  try {
    await transporter.sendMail({
      from: process.env.MAIL_FROM, to: process.env.CAREERS_TO_EMAIL || process.env.QUOTE_TO_EMAIL || 'importgroup@shipal.in', replyTo: clean(b.email, 200),
      subject: `Job application – ${clean(b.first, 60)} ${clean(b.last, 60)}`,
      html: `<p style="font-family:sans-serif">Name: <b>${clean(b.first, 60)} ${clean(b.last, 60)}</b><br>Email: ${clean(b.email, 200)}<br>Contact: ${clean(b.phone, 40)}</p>`,
      attachments: [{ filename: req.file.originalname.replace(/[^\w.\- ]/g, ''), content: req.file.buffer }],
    });
    res.json({ ok: true });
  } catch (e) { console.error(e); res.status(502).json({ error: 'send-failed' }); }
});

/* ---------- Tracking ---------- */
app.get('/api/track', async (req, res) => {
  const id = clean(req.query.id, 40);
  if (!/^[A-Za-z0-9\-/ ]{4,30}$/.test(id)) return res.status(400).json({ error: 'invalid-id' });
  if (!trackingConfigured()) return res.status(501).json({ error: 'tracking-not-configured' });
  try { res.json(await trackShipment(id)); }
  catch (e) { console.error(e); res.status(502).json({ error: 'tracking-error' }); }
});

app.use('/api', (_req, res) => res.status(404).json({ error: 'not-found' }));

/* ---------- Serve the built website (single-server deployment) ---------- */
const dist = path.resolve(__dirname, '../dist');
app.use(express.static(dist, { maxAge: '7d', index: false }));
app.get(/.*/, (_req, res) => res.sendFile(path.join(dist, 'index.html')));

app.listen(PORT, () => console.log(`Shipal API on http://localhost:${PORT}  (About: ${aiReady()}, email: ${mailReady()}, tracking: ${trackingConfigured()})`.replace('About:', 'AI:')));