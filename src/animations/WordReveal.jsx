import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../hooks/useMedia.js'

gsap.registerPlugin(ScrollTrigger)

// Words brighten one by one as the paragraph scrolls through the viewport.
export default function WordReveal({ text, className = '', as = 'p' }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current.querySelectorAll('.w'),
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.08,
          scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'bottom 45%', scrub: true },
        },
      )
    }, ref)
    return () => ctx.revert()
  }, [reduced])
  const T = as
  return (
    <T ref={ref} className={className}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="w inline-block">{w}&nbsp;</span>
      ))}
    </T>
  )
}
