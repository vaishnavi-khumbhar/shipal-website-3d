import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { scrollToTop } from '../hooks/useSmoothScroll.js'

export default function BackToTop() {
  const [p, setP] = useState(0)
  useEffect(() => {
    const on = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setP(max > 0 ? window.scrollY / max : 0)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on) }
  }, [])
  const show = p > 0.08
  const c = 2 * Math.PI * 20
  return (
    <button
      type="button"
      onClick={() => scrollToTop()}
      aria-label="Back to top"
      className={`fixed bottom-5 left-5 z-40 grid h-12 w-12 place-items-center rounded-full bg-white text-navy shadow-xl shadow-navy/20 transition-all duration-500 hover:bg-navy hover:text-white ${show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'}`}
    >
      <svg className="absolute inset-0 -rotate-90" viewBox="0 0 48 48" aria-hidden>
        <circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" strokeOpacity=".12" strokeWidth="2" />
        <circle cx="24" cy="24" r="20" fill="none" stroke="#08A8E4" strokeWidth="2" strokeDasharray={c} strokeDashoffset={c * (1 - p)} strokeLinecap="round" />
      </svg>
      <ArrowUp size={18} />
    </button>
  )
}
