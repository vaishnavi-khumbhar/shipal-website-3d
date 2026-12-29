import { motion, useReducedMotion } from 'framer-motion'

/* Page-load entrance animations shared by every hero.
   HeroSlide: content slides in (from left / right / below) with a soft blur.
   HeroLine:  thin brand accent line that grows under a heading.
   HeroBackdrop: animated branded background — drifting glows, a light beam
   that sweeps once, and a shipping route that draws itself with a moving dot. */

const ease = [0.22, 1, 0.36, 1]
const FROM = { left: { x: -80, y: 0 }, right: { x: 80, y: 0 }, up: { x: 0, y: 60 }, down: { x: 0, y: -40 } }

export function HeroSlide({ children, from = 'left', delay = 0, duration = 1.1, className = '', as = 'div', style }) {
  const reduced = useReducedMotion()
  const M = motion[as]
  const o = FROM[from] ?? FROM.left
  return (
    <M
      className={className}
      style={style}
      initial={reduced ? false : { opacity: 0, x: o.x, y: o.y, filter: 'blur(10px)' }}
      animate={{ opacity: 1, x: 0, y: 0, filter: 'blur(0px)', transitionEnd: { filter: 'none' } }}
      transition={{ duration, ease, delay }}
    >
      {children}
    </M>
  )
}

export function HeroLine({ delay = 0.7, className = '' }) {
  const reduced = useReducedMotion()
  return (
    <motion.span
      aria-hidden
      className={`block h-[4px] w-24 origin-left rounded-full bg-gradient-to-r from-navy via-sky-600 to-sky shadow-[0_0_14px_rgba(8,168,228,.45)] ${className}`}
      initial={reduced ? false : { scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: 1.2, ease, delay }}
    />
  )
}

export function HeroBackdrop({ dark = false }) {
  const reduced = useReducedMotion()
  const stroke = dark ? 'rgba(255,255,255,.35)' : 'rgba(30,35,88,.22)'
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [mask-image:linear-gradient(to_bottom,black_60%,transparent)]">
      {/* drifting glows */}
      <motion.div
        className="absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-sky/20 blur-[120px]"
        animate={reduced ? {} : { x: [0, -60, 0], y: [0, 40, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -left-40 top-40 h-[420px] w-[420px] rounded-full bg-navy/10 blur-[120px]"
        animate={reduced ? {} : { x: [0, 70, 0], y: [0, -30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="dotgrid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />

      {/* light beam that sweeps across once on load */}
      {!reduced && (
        <motion.div
          className="absolute -top-1/4 h-[150%] w-[22%] -skew-x-12 bg-gradient-to-r from-transparent via-white/70 to-transparent"
          initial={{ left: '-30%', opacity: 0 }}
          animate={{ left: '120%', opacity: [0, 1, 1, 0] }}
          transition={{ duration: 2.2, ease: 'easeInOut', delay: 0.2 }}
        />
      )}

      {/* shipping route: dashed arc draws in, then a glowing dot sails along it */}
      <svg className="absolute right-0 top-24 hidden h-[340px] w-[52%] md:block" viewBox="0 0 600 340" fill="none" preserveAspectRatio="none">
        <defs>
          <linearGradient id="hb-route" x1="0" x2="1">
            <stop offset="0" stopColor="#1e2358" stopOpacity="0" />
            <stop offset=".35" stopColor="#08a8e4" stopOpacity=".7" />
            <stop offset="1" stopColor="#1e2358" stopOpacity=".5" />
          </linearGradient>
        </defs>
        <motion.path
          id="hb-path"
          d="M10 300 C 160 120, 330 60, 590 90"
          stroke="url(#hb-route)"
          strokeWidth="2"
          strokeDasharray="6 9"
          initial={reduced ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.4, ease, delay: 0.5 }}
        />
        <motion.path
          d="M60 330 C 220 210, 380 190, 600 230"
          stroke={stroke}
          strokeWidth="1.5"
          strokeDasharray="3 10"
          initial={reduced ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.8, ease, delay: 0.8 }}
        />
        {/* ports */}
        {[[10, 300], [590, 90]].map(([cx, cy], i) => (
          <motion.circle key={i} cx={cx} cy={cy} r="5" fill="#08a8e4" initial={reduced ? false : { scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.6 + i * 2, duration: 0.5 }} style={{ transformOrigin: `${cx}px ${cy}px` }} />
        ))}
        {!reduced && (
          <g opacity="0">
            <set attributeName="opacity" to="1" begin="2.6s" fill="freeze" />
            <circle r="10" fill="#08a8e4" opacity=".25">
              <animateMotion dur="7s" begin="2.6s" repeatCount="indefinite" path="M10 300 C 160 120, 330 60, 590 90" />
            </circle>
            <circle r="4.5" fill="#08a8e4">
              <animateMotion dur="7s" begin="2.6s" repeatCount="indefinite" path="M10 300 C 160 120, 330 60, 590 90" />
            </circle>
          </g>
        )}
      </svg>
    </div>
  )
}