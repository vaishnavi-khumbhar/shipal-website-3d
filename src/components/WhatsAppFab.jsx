// Floating WhatsApp button: ripple waves, a rotating "chat on WhatsApp" text ring,
// an unread badge and a greeting bubble that pops up once per visit.
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { WhatsAppIcon } from './Social.jsx'
import { COMPANY } from '../data/site.js'

const KEY = 'shipal-wa-bubble'
const seen = () => { try { return sessionStorage.getItem(KEY) === '1' } catch { return false } }
const markSeen = () => { try { sessionStorage.setItem(KEY, '1') } catch { /* storage unavailable */ } }

export default function WhatsAppFab() {
  const [bubble, setBubble] = useState(false)
  const [badge, setBadge] = useState(() => !seen())
  useEffect(() => {
    if (seen()) return
    const t = setTimeout(() => setBubble(true), 4000)
    return () => clearTimeout(t)
  }, [])
  const close = () => { setBubble(false); setBadge(false); markSeen() }
  const href = `${COMPANY.whatsapp}?text=${encodeURIComponent('Hi Shipal, I would like a freight quote.')}`
  const ring = 'CHAT ON WHATSAPP • CHAT ON WHATSAPP • '

  return (
    <div className="fixed bottom-[100px] right-3 z-[60] sm:bottom-[116px] sm:right-5">
      {/* greeting bubble */}
      <AnimatePresence>
        {bubble && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="absolute bottom-3 right-[92px] w-[230px] origin-bottom-right rounded-2xl rounded-br-md bg-white p-4 text-left shadow-[0_24px_50px_-18px_rgba(8,26,61,.45)] ring-1 ring-navy/10"
          >
            <button type="button" onClick={close} aria-label="Close" className="absolute right-2 top-2 grid size-6 place-items-center rounded-full text-slate hover:bg-navy/5"><X size={14} /></button>
            <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#128C7E]">
              <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-[#25D366] opacity-75" /><span className="relative inline-flex size-2 rounded-full bg-[#25D366]" /></span>
              Shipal team
            </span>
            <p className="mt-1.5 text-sm font-semibold leading-snug text-navy">👋 Need a freight quote? Chat with us on WhatsApp.</p>
            <a href={href} target="_blank" rel="noopener noreferrer" onClick={close} className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-[#128C7E]">
              <WhatsAppIcon className="size-3.5" /> Start chat
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" onClick={close} className="group relative grid size-[84px] place-items-center">
        {/* ripple waves (behind) */}
        <span aria-hidden className="absolute inset-0 animate-[wa-wave_2.6s_ease-out_infinite] rounded-full bg-[#25D366]/35 motion-reduce:hidden" />
        <span aria-hidden className="absolute inset-0 animate-[wa-wave_2.6s_ease-out_1.3s_infinite] rounded-full bg-[#25D366]/25 motion-reduce:hidden" />
        {/* white disc + rotating text ring */}
        <span aria-hidden className="absolute inset-0 rounded-full bg-white shadow-[0_12px_28px_-10px_rgba(18,140,126,.55)] ring-1 ring-[#25D366]/25" />
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full animate-[spin_14s_linear_infinite] motion-reduce:animate-none" aria-hidden>
          <defs><path id="wa-ring" d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" /></defs>
          <text fontSize="8.4" fontWeight="800" letterSpacing="1" fill="#128C7E"><textPath href="#wa-ring" textLength="250" lengthAdjust="spacing">{ring}</textPath></text>
        </svg>
        {/* button */}
        <span className="relative grid size-14 place-items-center rounded-full bg-gradient-to-br from-[#2EE57A] to-[#128C7E] text-white shadow-[0_12px_26px_-8px_rgba(37,211,102,.9)] transition duration-300 group-hover:scale-110 group-hover:rotate-[-8deg]">
          <WhatsAppIcon className="size-7" />
        </span>
        {/* unread badge */}
        {badge && (
          <span className="absolute right-2 top-2 grid size-5 place-items-center rounded-full bg-red-500 text-[11px] font-bold text-white ring-2 ring-white">1</span>
        )}
      </a>
    </div>
  )
}