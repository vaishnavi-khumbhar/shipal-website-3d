import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, Mail } from 'lucide-react'
import { WhatsAppIcon } from './Social.jsx'
import { img as imgUrl, imgSet, video as videoUrl, imageByKey, pexelsUrl, pexelsSet, COMPANY } from '../data/site.js'

/* Page-level SEO: React 19 hoists <title>/<meta>/<link> into <head>. */
export function Seo({ title, description, path = '/', jsonLd }) {
  const url = `https://www.shipal.in${path}`
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </>
  )
}

/* Responsive Pexels photo with branded fallback if the image can't load. */
export function Img({ image, k, className = '', imgClassName = '', priority = false, sizes = '100vw', overlay = true }) {
  const [state, setState] = useState('loading')
  const [usePx, setUsePx] = useState(true)
  image = image || imageByKey(k)
  // HD Pexels photo when the image has a `px` id; falls back to the local copy if it can't load.
  const px = usePx && image.px
  return (
    <div className={`img-fallback overflow-hidden ${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} ${className}`}>
      <img
        key={px ? 'px' : 'local'}
        src={px ? pexelsUrl(image.px, 1600) : imgUrl(image.k)}
        srcSet={px ? pexelsSet(image.px) : imgSet(image.k)}
        sizes={sizes}
        alt={image.alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchpriority={priority ? 'high' : 'auto'}
        decoding="async"
        onLoad={() => setState('ok')}
        onError={() => (px ? setUsePx(false) : setState('err'))}
        className={`h-full w-full object-cover transition-opacity duration-700 ${state === 'ok' ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
      />
      {state !== 'ok' && overlay && (
        <div className="absolute inset-0" aria-hidden>
          <svg className="absolute inset-0 h-full w-full opacity-25" preserveAspectRatio="none">
            <defs>
              <pattern id="ctr" width="22" height="22" patternUnits="userSpaceOnUse">
                <path d="M0 0H11V22H0z" fill="rgba(255,255,255,.08)" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#ctr)" />
          </svg>
        </div>
      )}
    </div>
  )
}

export function Button({ to, href, children, variant = 'primary', className = '', icon, ...rest }) {
  const styles = {
    primary: 'bg-navy text-white hover:bg-sky-600',
    sky: 'bg-sky text-white hover:bg-navy',
    ghost: 'bg-white text-navy ring-1 ring-navy/15 hover:ring-navy/40',
    light: 'bg-white text-navy hover:bg-sky hover:text-white',
    outlineLight: 'text-white ring-1 ring-white/30 hover:bg-white hover:text-navy',
    outline: 'bg-white text-navy ring-1 ring-navy/15 hover:ring-navy/40',
  }[variant]
  const inner = (
    <>
      <span className="relative">{children}</span>
      <span className="relative grid h-7 w-7 place-items-center rounded-full bg-current/10 transition-transform duration-500 group-hover:rotate-45">
        <ArrowUpRight size={15} />
      </span>
    </>
  )
  const cls = `group relative inline-flex shrink-0 items-center gap-3 whitespace-nowrap overflow-hidden rounded-full py-2.5 pl-6 pr-2.5 text-[16px] font-medium transition-all duration-300 active:scale-[.98] ${styles} ${className}`
  if (to) return <Link to={to} className={cls} {...rest}>{inner}</Link>
  if (href) return <a href={href} className={cls} {...rest}>{inner}</a>
  return <button className={cls} {...rest}>{inner}</button>
}

export function Reveal({ children, delay = 0, y = 32, className = '', as = 'div' }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </M>
  )
}

/* Headline that rises line by line from behind a mask. Pass lines as array. */
export function MaskHeading({ lines, as = 'h2', className = '', delay = 0, immediate = false }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const go = immediate || inView
  const H = as
  return (
    <H ref={ref} className={className}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className="block"
            initial={{ y: '110%', rotate: 2 }}
            animate={go ? { y: '0%', rotate: 0 } : {}}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: delay + i * 0.09 }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </H>
  )
}

/* Mouse-driven 3D tilt with a light sheen. */
export function TiltCard({ children, className = '', max = 8 }) {
  const ref = useRef(null)
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rx = useSpring(useTransform(my, [0, 1], [max, -max]), { stiffness: 150, damping: 18 })
  const ry = useSpring(useTransform(mx, [0, 1], [-max, max]), { stiffness: 150, damping: 18 })
  const glare = useTransform([mx, my], ([x, y]) => `radial-gradient(500px circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,.35), transparent 45%)`)
  const move = (e) => {
    if (e.pointerType === 'touch') return
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width)
    my.set((e.clientY - r.top) / r.height)
  }
  const leave = () => { mx.set(0.5); my.set(0.5) }
  return (
    <div style={{ perspective: 1200 }} className="h-full">
      <motion.div ref={ref} onPointerMove={move} onPointerLeave={leave} style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }} className={`relative h-full ${className}`}>
        {children}
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-soft-light" style={{ background: glare }} />
      </motion.div>
    </div>
  )
}

export function Counter({ to, suffix = '', className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    let raf, start
    const dur = 1600
    const step = (t) => {
      start ??= t
      const k = Math.min(1, (t - start) / dur)
      setV(Math.round(to * (1 - Math.pow(1 - k, 4))))
      if (k < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [inView, to])
  return <span ref={ref} className={className}>{v}{suffix}</span>
}

/* "Cargo *Tracking*" → Cargo <em>Tracking</em> (emphasis in brand sky). */
export function rich(t) {
  if (typeof t !== 'string' || !t.includes('*')) return t
  return t.split(/\*(.+?)\*/g).map((part, i) => (i % 2 ? <span key={i} className="text-sky-600">{part}</span> : part))
}

/* Inner-page hero: oversized title + full-bleed image that scales on scroll.
   Accepts both styles: { eyebrow, title, muted, intro } or { title: 'A *b*', text, crumbs }. */
export function PageHero({ eyebrow, title, muted, intro, text, crumbs, image, chips, steps, children }) {
  const label = eyebrow ?? crumbs?.at(-1)?.label
  const body = intro ?? text
  const pic = typeof image === 'string' ? imageByKey(image) : image
  const stacked = text !== undefined || crumbs !== undefined
  return (
    <section className={`relative isolate pt-32 sm:pt-40 ${pic ? '' : 'overflow-hidden pb-6'}`}>
      {/* pages without a photo get a soft branded backdrop */}
      {!pic && (
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black_55%,transparent)]">
          <div className="absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-sky/15 blur-[120px]" />
          <div className="absolute -left-40 top-40 h-[420px] w-[420px] rounded-full bg-navy/10 blur-[120px]" />
          <div className="dotgrid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
        </div>
      )}
      <div className="container-x">
        {label && (
          <Reveal>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
              {crumbs && <><Link to="/" className="text-slate hover:text-navy">Home</Link><span className="text-slate/50">/</span></>}
              <span className="eyebrow">{label}</span>
            </nav>
          </Reveal>
        )}
        <MaskHeading as="h1" immediate delay={0.3} className="display-xl mt-6 max-w-6xl" lines={[rich(title), ...(muted ? [<span className="muted-tail" key="m">{muted}</span>] : [])]} />
        {stacked ? (
          <>
            {body && <Reveal delay={0.5} className="lead mt-8 max-w-2xl"><p>{body}</p></Reveal>}
            {children}
          </>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            {body && <Reveal delay={0.5} className="lead max-w-2xl lg:col-span-7"><p>{body}</p></Reveal>}
            {children && <Reveal delay={0.6} className="flex flex-wrap items-start gap-3 lg:col-span-5 lg:justify-end">{children}</Reveal>}
          </div>
        )}
      </div>
      {pic && <ScaleImage image={pic} chips={chips} steps={steps} />}
    </section>
  )
}

/* Inner-page hero image as a 3D card: it tilts back and lifts flat as you scroll in,
   follows the mouse, and can carry chips or journey stages. */
export function ScaleImage({ image, chips, steps, className = '' }) {
  const ref = useRef(null)
  const [p, setP] = useState(0)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 120, damping: 20 })
  const sy = useSpring(my, { stiffness: 120, damping: 20 })
  useEffect(() => {
    const on = () => {
      const r = ref.current?.getBoundingClientRect()
      if (!r) return
      const vh = window.innerHeight
      setP(Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.75))))
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on) }
  }, [])
  const rotateX = useTransform(sy, (v) => (1 - p) * 20 - v * 6)
  const rotateY = useTransform(sx, (v) => v * 8)
  const move = (e) => {
    if (e.pointerType === 'touch') return
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const leave = () => { mx.set(0); my.set(0) }
  return (
    <div ref={ref} onPointerMove={move} onPointerLeave={leave} className={`container-x mt-12 sm:mt-16 ${className}`} style={{ perspective: 1400 }}>
      <motion.div
        style={{ rotateX, rotateY, scale: 0.9 + p * 0.1, transformStyle: 'preserve-3d' }}
        className="relative origin-bottom will-change-transform"
      >
        {/* glow behind the card */}
        <div aria-hidden className="absolute -inset-x-6 -bottom-10 top-10 -z-10 rounded-[40px] bg-gradient-to-r from-sky/40 via-[#2f72c0]/30 to-navy/40 blur-3xl" />
        {/* gradient frame */}
        <div className="rounded-[30px] bg-gradient-to-br from-sky/80 via-white/40 to-navy/70 p-[1.5px] shadow-[0_60px_120px_-50px_rgba(8,26,61,.7)]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[29px] bg-navy-900 sm:aspect-[16/8] lg:aspect-[16/7]">
            <Img image={image} priority sizes="(min-width: 1320px) 1240px, 100vw" className="absolute inset-0" />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#061a3d]/45 to-transparent" />
            {/* journey stages (e.g. how tracking works) */}
            {steps?.length > 0 && (
              <div className="absolute inset-x-3 top-3 rounded-2xl bg-white/90 p-3 shadow-xl ring-1 ring-white backdrop-blur-md sm:inset-x-8 sm:top-6 sm:p-4">
                <ol className="relative grid gap-y-3" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
                  <span aria-hidden className="absolute left-[10%] right-[10%] top-[15px] h-[3px] rounded-full bg-navy/10 sm:top-[19px]" />
                  <motion.span aria-hidden initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 2.4, delay: 0.8, ease: [0.22, 1, 0.36, 1] }} className="absolute left-[10%] right-[10%] top-[15px] h-[3px] origin-left rounded-full bg-gradient-to-r from-navy via-sky-600 to-sky sm:top-[19px]" />
                  {steps.map(([Icon, label], i) => (
                    <motion.li key={label} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.9 + i * 0.4, duration: 0.6 }} className="relative flex flex-col items-center gap-1.5 text-center">
                      <span className="relative grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-navy to-sky-600 text-white shadow-[0_0_0_4px_rgba(8,168,228,.15)] sm:h-10 sm:w-10">
                        <Icon size={15} />
                        {i === steps.length - 1 && <span className="absolute inset-0 animate-ping rounded-full bg-sky/40" />}
                      </span>
                      <span className="text-[11px] font-semibold leading-tight text-navy sm:text-sm">{label}</span>
                    </motion.li>
                  ))}
                </ol>
              </div>
            )}
            {/* light sweep */}
            <div aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 animate-[topbar-shine_9s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/15 to-transparent" />
          </div>
        </div>
        {/* floating chips (pop out in 3D) */}
        {chips?.length > 0 && (
          <div className={`pointer-events-none absolute -bottom-5 left-4 flex-wrap gap-2 sm:left-8 ${steps?.length ? 'hidden sm:flex' : 'flex'}`} style={{ transform: 'translateZ(60px)' }}>
            {chips.map((c, i) => (
              <motion.span
                key={c}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy shadow-[0_14px_30px_-12px_rgba(8,26,61,.45)] ring-1 ring-navy/10"
              >
                <span className="mr-2 inline-block h-2 w-2 rounded-full bg-sky align-middle shadow-[0_0_8px_2px_rgba(8,168,228,.6)]" />{c}
              </motion.span>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  )
}

export function CtaBand({ title = 'We invite you to be our customer.', muted = 'Tell us what you’re moving.', image }) {
  const contacts = [
    { href: `mailto:${COMPANY.email}`, label: COMPANY.email, Icon: ({ className }) => <Mail size={15} className={className} /> },
    { href: COMPANY.whatsapp, label: 'WhatsApp', Icon: WhatsAppIcon, ext: true, green: true },
  ]
  return (
    <section className="container-x py-20 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-navy via-[#26306f] to-[#0b4a8f] shadow-[0_40px_90px_-40px_rgba(8,26,61,.7)]"
      >
        {/* photo on the right, slowly zooming, fading into the colour on the left */}
        {image && (
          <motion.div className="absolute inset-y-0 right-0 w-full [mask-image:linear-gradient(90deg,transparent,black_45%)] lg:w-[65%]" animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}>
            <Img image={image} className="h-full w-full !bg-transparent" imgClassName="opacity-70" overlay={false} />
          </motion.div>
        )}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-navy via-navy/70 to-navy/0 lg:via-navy/40" />
        <div aria-hidden className="absolute -left-24 -top-24 size-80 rounded-full bg-sky/30 blur-[100px]" />
        {/* dotted grid on the left */}
        <div aria-hidden className="absolute inset-0 opacity-40 [mask-image:linear-gradient(90deg,black,transparent_60%)]" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,.25) 1.2px, transparent 1.2px)', backgroundSize: '24px 24px' }} />

        <div className="relative grid gap-10 px-7 py-14 sm:px-12 sm:py-20 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <Reveal><span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur-md"><span className="size-2 rounded-full bg-sky" /> Let’s ship together</span></Reveal>
            <MaskHeading className="display-md mt-6 max-w-2xl font-semibold text-white" lines={[title, <span key="m">{muted}</span>]} />
            <Reveal delay={0.15} className="mt-9 flex flex-wrap gap-3">
              <Button to="/quote" variant="sky">Get a quote</Button>
              <Button to="/contact" variant="outlineLight">Contact us</Button>
            </Reveal>
            <Reveal delay={0.25} className="mt-8 flex flex-wrap gap-2.5">
              {contacts.map(({ href, label, Icon, ext, green }) => (
                <a key={label} href={href} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 text-[14.5px] font-medium text-white/90 backdrop-blur-md transition hover:border-sky hover:bg-sky hover:text-white">
                  <Icon className={`size-[15px] transition group-hover:text-white ${green ? 'text-[#25D366]' : 'text-sky'}`} /> {label}
                </a>
              ))}
            </Reveal>
          </div>

          {/* floating info card */}
          <div className="hidden lg:col-span-5 lg:flex lg:justify-end">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} className="w-[280px] rounded-3xl border border-white/20 bg-white/10 p-6 text-white shadow-[0_30px_60px_-25px_rgba(0,0,0,.5)] backdrop-blur-xl">
                <span className="flex items-center gap-2 text-sm font-medium text-white/80">
                  <span className="relative flex size-2.5"><span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" /><span className="relative inline-flex size-2.5 rounded-full bg-emerald-400" /></span>
                  Our team is available
                </span>
                <p className="mt-3 font-display text-2xl font-semibold leading-tight">Quick quotes for sea &amp; air freight</p>
                <p className="mt-2 text-[14.5px] text-white/75">{COMPANY.hours}</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

/* ---------- Shared helpers (used by the enquiry, tracking, careers and contact flows) ---------- */
export const ease = [0.22, 1, 0.36, 1]
export const SITE = 'https://www.shipal.in'
export const asset = (p) => `${import.meta.env.BASE_URL}${p}`
export const fadeUp = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } }
export const stagger = (d = 0.08) => ({ hidden: {}, show: { transition: { staggerChildren: d } } })
export const breadcrumbLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.label, item: `${SITE}${it.to}` })),
})
export const Tilt = ({ children, max = 6, className = '' }) => <TiltCard max={max} className={className}>{children}</TiltCard>

export function SectionHead({ kicker, title, text, className = '' }) {
  return (
    <div className={className}>
      {kicker && <Reveal><span className="eyebrow">{kicker}</span></Reveal>}
      <MaskHeading className="display-md mt-4" lines={[rich(title)]} />
      {text && <Reveal delay={0.1}><p className="lead mt-4 max-w-2xl">{text}</p></Reveal>}
    </div>
  )
}

/* Muted looping film (local MP4) that only plays while on screen. */
export function Video({ k, className = '', poster }) {
  const ref = useRef(null)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.1 })
    io.observe(v)
    return () => io.disconnect()
  }, [])
  const posterKey = poster || { hero: 'hero', port: 'portAerial', cranes: 'portAerial', loading: 'containers', air: 'air', takeoff: 'airAlt', road: 'road', customs: 'customs', warehouse: 'warehouse', warehouseAerial: 'warehouseAlt' }[k] || 'hero'
  return (
    <div className={`media-fallback relative overflow-hidden ${className}`}>
      <video ref={ref} className="absolute inset-0 h-full w-full object-cover" src={videoUrl(k)} poster={imgUrl(posterKey, 960)} muted loop playsInline preload="metadata" aria-hidden />
    </div>
  )
}