import ShippingGuide from '../components/ShippingGuide.jsx'
import FaqSearch from '../components/FaqSearch.jsx'
import { MaskHeading, Reveal } from '../components/ui.jsx'

export function GuideSection() {
  return (
    <section className="container-x py-20 sm:py-28">
      <div className="mb-12 max-w-3xl lg:max-w-none">
        <Reveal><span className="eyebrow">Shipping guide</span></Reveal>
        <MaskHeading className="display-md mt-5 lg:whitespace-nowrap lg:text-[clamp(2rem,3.3vw,3.4rem)]" lines={[<span key="m">Sea or air? <span className="muted-tail">Find your starting point.</span></span>]} />
      </div>
      <Reveal><ShippingGuide /></Reveal>
    </section>
  )
}

export function FaqSection() {
  return (
    <section className="bg-sky-50/60 py-20 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal><span className="eyebrow">FAQ</span></Reveal>
          <MaskHeading className="display-md mt-5" lines={['Questions,', <span key="m" className="muted-tail">answered.</span>]} />
          <Reveal delay={0.1}><p className="lead mt-5">Verified answers from Shipal. Can’t find yours? Ask the assistant or our team.</p></Reveal>
        </div>
        <Reveal delay={0.1} className="lg:col-span-8"><FaqSearch /></Reveal>
      </div>
    </section>
  )
}