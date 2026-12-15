import { Seo, Button, MaskHeading } from '../components/ui.jsx'

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80vh] flex-col justify-center pt-32">
      <Seo title="Page not found – Shipal" description="This page could not be found." path="/404" />
      <meta name="robots" content="noindex" />
      <p className="font-display text-[28vw] font-bold leading-none tracking-[-0.01em] text-navy/10 sm:text-[16rem]">404</p>
      <MaskHeading as="h1" immediate className="display-md -mt-6" lines={['This shipment went off route.']} />
      <div className="mt-8 flex flex-wrap gap-3">
        <Button to="/">Back to home</Button>
        <Button to="/contact" variant="ghost">Contact us</Button>
      </div>
    </section>
  )
}
