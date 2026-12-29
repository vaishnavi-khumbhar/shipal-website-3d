import { Clock, Phone, Mail, MessageCircle } from 'lucide-react'
import { Seo, MaskHeading } from '../components/ui.jsx'
import QuoteForm from '../components/QuoteForm.jsx'
import { HeroSlide, HeroLine, HeroBackdrop } from '../components/HeroMotion.jsx'
import { COMPANY } from '../data/site.js'

export default function Quote() {
  return (
    <>
      <Seo
        title="Get a Freight Quote | Ocean & Air Freight – Shipal"
        description="Request a quote from Shipal for ocean freight, air freight, custom clearance, warehousing or reefer shipments to and from India."
        path="/quote"
      />
      <section className="relative isolate overflow-hidden pb-24 pt-32 sm:pt-40">
        <HeroBackdrop />
        <div className="container-x relative grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <HeroSlide from="left" delay={0.05}><span className="eyebrow">Get a quote</span></HeroSlide>
            <HeroSlide from="left" delay={0.15}>
              <MaskHeading as="h1" immediate delay={0.25} className="display-lg mt-5" lines={['Shipment', <span key="m" className="muted-tail">Enquiry Form.</span>]} />
            </HeroSlide>
            <HeroLine delay={0.75} className="mt-6" />
            <HeroSlide from="left" delay={0.5}><p className="lead mt-6 max-w-md">Share what you’re moving and where. Our Mumbai team will respond with options across ocean and air.</p></HeroSlide>
            <HeroSlide from="left" delay={0.65} className="mt-10 space-y-4 text-navy">
              <a href={`tel:${COMPANY.mobileHref}`} className="flex items-center gap-3 hover:text-sky-600"><Phone size={18} className="text-sky-600" /> {COMPANY.mobile}</a>
              <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-sky-600"><MessageCircle size={18} className="text-sky-600" /> WhatsApp us</a>
              <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-3 hover:text-sky-600"><Mail size={18} className="text-sky-600" /> {COMPANY.email}</a>
              <p className="flex items-center gap-3 text-slate"><Clock size={18} className="text-sky-600" /> {COMPANY.hours}</p>
            </HeroSlide>
          </div>
          <HeroSlide from="right" delay={0.35} duration={1.2} className="lg:col-span-7">
            <QuoteForm />
          </HeroSlide>
        </div>
      </section>
    </>
  )
}