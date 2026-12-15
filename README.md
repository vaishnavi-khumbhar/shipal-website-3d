# Shipal — premium logistics website (React + Vite)

## Run locally
    npm install
    npm run dev        # http://localhost:5173

## Build for hosting
    npm run build      # output in dist/

Upload the contents of `dist/` to your host.
- Netlify: `_redirects` is included (SPA routing works).
- Vercel: `vercel.json` is included.
- Hostinger / cPanel / Apache: `.htaccess` is included in `dist/`.
- Host without rewrite support: build with `VITE_ROUTER=hash npm run build`.

## 3D
- Models live in `public/models/*.glb` (meshopt-compressed, WebP textures, 40–200 KB each):
  ship, 40ft containers (sky / navy / white), cargo aircraft, truck with trailer, warehouse rack.
  They are original Shipal models authored in `model-studio/build.js` (real-world dimensions,
  corrugated walls, door hardware, branded livery). Regenerate with `npm run dev` running on port 5199
  (`npx vite --port 5199`) and then `npm run models`.
- `public/media/shipal-film.mp4` is rendered from the same 3D scene (`npm run film`). Replace it
  with real drone footage any time — keep the file name.
- Hero: `src/sections/Hero3D.jsx` + `src/three/HeroWorld.jsx` (scroll camera path, ocean shader,
  wake, routes, shadows, lifting container). Service cards: `src/three/ServiceModels.jsx`.

## Content, backend & media (merged from the shipal-website project)
- `src/data/content.js` — **single source of truth** for all Shipal content (company, about, services,
  offices + map addresses, FAQs, nav, social links, credit). `src/data/site.js` only adapts it for the UI.
- Pages: Home, About, Services, 5 service pages, Tariff, **Cargo Tracking**, **Careers** (resume upload),
  Contact (Google Maps per office), Get a Quote (4-step Shipment Enquiry Form). Old shipal.in URLs redirect.
- Widgets: AI Logistics Assistant (chat), FAQ search, Shipping Guide, WhatsApp button.
- `server/` — Express API for the assistant, quote/contact email, careers upload and tracking.
  Copy `.env.example` to `server/.env`, fill in keys, then `npm run server` (port 8787; `npm run dev` proxies `/api`).
  Without keys every form shows an honest "not connected" state with a pre-filled email fallback.
- `public/images` (HD WebP) and `public/videos` (MP4) — local Pexels media, no hot-linking.

## Where things live
- `src/data/site.js` — ALL content: services, offices, phones, values, tariffs, Pexels photo IDs.
- `src/pages/` — Home, About, Services, ServiceDetail (5 service pages), Tariffs, Contact, Quote, 404.
- `src/sections/` — home page sections (hero, MOVE/ARRIVE crane scene, services rail, globe, process…).
- `src/three/` — 3D: floating container stack, hanging container, interactive globe (procedural, no model files).
- `public/` — favicon, robots.txt, sitemap.xml.

## To finish before launch
1. Tariffs: add the actual figures to `rows` in `src/pages/Tariffs.jsx` (left empty on purpose — nothing invented).
2. Forms: the quote/contact form validates and hands the enquiry to WhatsApp (+91 98338 58509) or email
   (import.mum@shipal.com). To send to a CRM/Google Sheet instead, replace `onSubmit` in `src/components/QuoteForm.jsx`.
3. Photos load from the Pexels CDN (free commercial licence). Swap any photo by changing its ID in `site.js`.
