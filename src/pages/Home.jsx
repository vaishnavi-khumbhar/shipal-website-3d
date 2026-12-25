import { Seo, CtaBand } from '../components/ui.jsx'
import Hero3D from '../sections/Hero3D.jsx'
import MoveArrive from '../sections/MoveArrive.jsx'
import Intro from '../sections/Intro.jsx'
import ServicesShowcase from '../sections/ServicesShowcase.jsx'
import GlobalReach from '../sections/GlobalReach.jsx'
import WhyChoose from '../sections/WhyChoose.jsx'
import Process from '../sections/Process.jsx'
import Stats from '../sections/Stats.jsx'
import CinematicFilm from '../sections/CinematicFilm.jsx'
import QuickQuote from '../sections/QuickQuote.jsx'
import CargoSolutions from '../sections/CargoSolutions.jsx'
import { GuideSection, FaqSection } from '../sections/GuideFaq.jsx'
import { IMG, FAQS } from '../data/site.js'

export default function Home() {
  return (
    <>
      <Seo
        title="Shipal | Leading Freight Forwarding Company in India"
        description="Shipal Line India is a Mumbai-based logistics company and a leading freight forwarding company in India, offering sea freight, air freight and reefer cargo solutions for containerized cargo, break bulk, flat rack and ODC shipments."
        path="/"
        jsonLd={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }}
      />
      <Hero3D />
      <QuickQuote />
      <Intro />
      <CargoSolutions />
      <MoveArrive />
      <ServicesShowcase />
      <CinematicFilm />
      <GlobalReach />
      <WhyChoose />
      <Process />
      <Stats />
      <GuideSection />
      <FaqSection />
      <CtaBand image={IMG.portSunrise} />
    </>
  )
}