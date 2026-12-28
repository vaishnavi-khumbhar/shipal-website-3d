// View-model for the 3D site. ALL business content comes from ./content.js
// (the single source of truth, taken from www.shipal.in — also used by the AI
// assistant in server/knowledge.js). Edit content there, not here.
import { Ship, Plane, Truck, FileCheck2, Warehouse, Snowflake } from 'lucide-react'
import * as C from './content.js'

const BASE = import.meta.env.BASE_URL

/* ---------- Local HD photography (public/images, Pexels licence) ---------- */
// Each photo ships as key.webp (1920px) and key-960.webp.
export const img = (k, w = 1920) => `${BASE}images/${k}${w <= 960 ? '-960' : ''}.webp`
export const imgSet = (k) => `${img(k, 960)} 960w, ${img(k)} 1920w`
export const video = (k) => `${BASE}videos/${k}.mp4`

/* ---------- HD photos from Pexels (free licence) ---------- */
// Number = the id at the end of a pexels.com photo link. Change one to swap a photo.
export const pexelsUrl = (id, w = 1600) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`
export const pexelsSet = (id) => `${pexelsUrl(id, 800)} 800w, ${pexelsUrl(id, 1280)} 1280w, ${pexelsUrl(id, 1920)} 1920w, ${pexelsUrl(id, 2600)} 2600w`
const SERVICE_PX = {
  'ocean-freight': [262353, 39779002], // container ship at sunset · top-down ship bow with containers
  'air-freight': [27490332, 9749472], // aircraft being loaded with cargo · cargo loading at an airport
  'road-transport': [12261472, 40226285], // semi-truck on a highway · two freight trucks on a green highway
  'customs-clearance': [9716365, 1427541], // aerial container yard · stacked containers at a port
  warehousing: [10834810], // stacked cartons (second photo uses the local warehouse racks)
}
const REEFER_PX = 27099094 // refrigerated trucks

const ALT = {
  hero: 'Aerial view of a container ship sailing across a calm sea',
  ocean: 'Fully loaded container ship seen from directly above',
  port: 'Container port with stacked containers and cranes at sunset',
  portAerial: 'Aerial view of stacked cargo containers and cranes at a dock',
  portSunset: 'Cargo ships and gantry cranes at a container terminal',
  ships: 'Aerial view of cargo container ships at sea',
  containers: 'Colourful shipping containers on a vessel',
  customs: 'Top-down view of a cargo ship docked at a container port',
  air: 'Ground crew loading air cargo onto an aircraft',
  airAlt: 'Air cargo being loaded onto an aircraft',
  road: 'Cargo truck on a highway with mountains behind',
  roadAlt: 'Semi-trailer trucks on a highway',
  warehouse: 'Modern logistics warehouse with stocked shelves',
  warehouseAlt: 'Organised warehouse racks and pallets',
  team: 'Warehouse team handling boxes on organised shelves',
  shipalTeam: 'The Shipal Line India team at our office',
}
const P = (k) => ({ k, alt: ALT[k] })

export const IMG = {
  heroShip: P('hero'), shipNight: P('ships'), ocean: P('ocean'), oceanAerial: P('portAerial'),
  air: P('air'), airLoading: P('airAlt'), road: P('road'), roadPort: P('roadAlt'),
  customs: P('customs'), customsClose: P('containers'), warehouse: P('warehouse'), warehouseStack: P('warehouseAlt'),
  reefer: P('containers'), craneSunset: P('portSunset'), portSunrise: P('port'), portBlue: P('portSunset'),
  containersAerial: P('portAerial'), portDrone: P('portAerial'), portNight: P('ships'), team: P('containers'), shipalTeam: { k: 'shipal-team', alt: ALT.shipalTeam },
}
export const imageByKey = (k) => P(k)

/* ---------- Company ---------- */
const mumbai = C.offices.find((o) => o.primary) || C.offices[0]
export const COMPANY = {
  name: C.company.legalName,
  short: C.company.name,
  upper: C.company.upperName,
  cin: C.company.cin,
  email: C.company.email,
  hours: 'Mon – Sat, 9:45 AM – 6:30 PM · Sunday closed',
  phone: mumbai.phones[0].display,
  phoneHref: mumbai.phones[0].tel,
  mobile: C.company.whatsappDisplay,
  mobileHref: `+${C.company.whatsapp}`,
  whatsapp: `https://wa.me/${C.company.whatsapp}`,
  invite: C.company.invite,
  description: C.company.description,
  tagline: C.company.tagline,
  heroTitle: C.company.heroTitle,
  heroText: C.company.heroText,
}

const cityName = { mumbai: 'Mumbai', thailand: 'Bangkok', delhi: 'Delhi-NCR', chennai: 'Chennai' }
const officeLabel = { 'Our Location': 'Corporate office', 'Overseas Branches': 'Overseas branch', Branches: 'Branch office' }
export const OFFICES = C.offices.map((o) => ({
  key: o.id,
  city: cityName[o.id] || o.city,
  title: o.title,
  label: officeLabel[o.group] || o.group,
  group: o.group,
  country: o.country,
  address: o.lines.join(' '),
  lines: o.lines,
  phones: o.phones.map((p) => [p.display, p.tel, p.label]),
  lat: o.coords[1],
  lon: o.coords[0],
  // Only offices with a `map` address get Google Maps links (currently Mumbai only).
  map: o.map ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.map)}` : null,
  mapEmbed: o.map ? `https://www.google.com/maps?q=${encodeURIComponent(o.map)}&output=embed` : null,
}))

/* ---------- Services ---------- */
const ICONS = { Ship, Plane, Truck, FileCheck2, Warehouse, Snowflake }
// Services not offered on this site for now, and ones shown as "Coming soon".
export const HIDDEN_SERVICES = ['road-transport', 'customs-clearance']
const SOON = ['warehousing']
export const SERVICES = C.services.filter((s) => !HIDDEN_SERVICES.includes(s.slug)).map((s) => ({
  soon: SOON.includes(s.slug),
  slug: s.slug,
  legacy: s.legacy,
  title: s.name,
  icon: ICONS[s.icon] || Ship,
  img: { ...P(s.media.image), px: SERVICE_PX[s.slug]?.[0] },
  img2: { ...P(s.media.image2), px: SERVICE_PX[s.slug]?.[1] },
  video: s.media.video,
  short: s.text,
  tagline: s.short,
  intro: s.intro,
  why: s.why,
  closing: s.closing,
  seoTitle: s.seoTitle,
  seoDesc: s.seoDesc,
  groups: s.sections.map((g) => ({ h: g.title, text: g.text, items: g.items })),
}))

export const REEFER = { title: C.reefer.name, icon: Snowflake, img: { ...P('containers'), px: REEFER_PX }, short: C.reefer.text }

/* ---------- About / why / values ---------- */
export const ABOUT = C.about
export const STORY = C.story
export const DIRECTOR = C.director
export const CARGO = C.cargoSolutions
export const VALUES = [...C.about.pillars, ...C.about.values].map((v) => ({ t: v.title, d: v.text, icon: v.icon }))
export const WHY = C.whyChoose.items.map((w) => ({ t: w.title, d: w.text, icon: w.icon, img: P(w.media) }))
export const WHY_HEAD = { h: C.whyChoose.heading, text: C.whyChoose.text }

// "How it works" — from the Shipal site's service descriptions.
export const PROCESS = [
  { t: 'Share your requirement', d: 'Tell us origin, destination and cargo via our enquiry form, assistant, phone or WhatsApp.', img: P('containers') },
  { t: 'Pickup at origin', d: 'Personalised service begins at the point of origin — with 24/7 pickup from our own fleet.', img: P('road') },
  { t: 'Customs & documentation', d: 'Our customs experts handle documentation and compliance to minimise delays.', img: { ...P('port'), px: 1427541, alt: 'Stacked shipping containers at a port terminal' } },
  { t: 'Sea or air', d: 'Your cargo moves by sea or air, whichever best fits the shipment.', img: P('portSunset') },
  { t: 'Delivered to your door', d: 'A seamless experience from start to finish, right up to your doorstep.', img: P('warehouseAlt') },
]

export const STATS = [
  { n: 3, suffix: '+', l: 'Years in the supply chain industry' },
  { n: 4, suffix: '', l: 'Offices across India and Thailand' },
  { n: 85, suffix: '+', l: 'Countries in our reefer partner network' },
  { n: 24, suffix: '/7', l: 'Pickup with our own fleet' },
]

export const TARIFFS_HEAD = C.tariffs.heading
export const TARIFFS = C.tariffs.sections.map((t) => ({ t }))
export const CAREERS = C.careers
export const FAQS = C.faqs

export const NAV = C.nav.map((n) => ({ to: n.to, label: n.label }))

// Social profiles (from content.js) — entries without a URL are hidden.
export const SOCIAL = [...C.social, { id: 'whatsapp', label: 'WhatsApp', url: `https://wa.me/${C.company.whatsapp}` }]
export const CREDIT = C.credit