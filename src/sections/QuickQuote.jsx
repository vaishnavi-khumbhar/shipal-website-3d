import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Ship, Plane, Truck, MapPin, ArrowRight } from 'lucide-react'
import { Reveal } from '../components/ui.jsx'

const MODES = [['sea', 'Sea', Ship], ['air', 'Air', Plane], ['road', 'Road', Truck]]

// Quick quote bar: picks mode + route and hands over to the full Shipment Enquiry Form.
export default function QuickQuote() {
  const [mode, setMode] = useState('sea')
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const nav = useNavigate()
  const go = (e) => {
    e.preventDefault()
    const q = new URLSearchParams({ mode, ...(from && { pol: from }), ...(to && { pod: to }) })
    nav(`/quote?${q}`)
  }
  return (
    <section className="relative z-10 bg-white pb-2 pt-10 sm:pb-4 sm:pt-14">
      <div className="container-x">
        <Reveal>
          <form onSubmit={go} className="grid items-end gap-4 rounded-xl border border-navy/10 bg-white p-4 shadow-[0_30px_70px_-35px_rgba(30,35,88,.35)] sm:p-5 lg:grid-cols-[auto_1fr_1fr_auto]">
            <div>
              <p className="mb-2 text-sm font-semibold text-navy">Get a quick quote</p>
              <div role="radiogroup" aria-label="Shipment mode" className="flex gap-1 rounded-full bg-mist p-1">
                {MODES.map(([v, l, I]) => (
                  <button key={v} type="button" role="radio" aria-checked={mode === v} onClick={() => setMode(v)} className={`relative inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold transition ${mode === v ? 'text-white' : 'text-navy hover:text-sky-600'}`}>
                    {mode === v && <motion.span layoutId="qq-mode" className="absolute inset-0 rounded-full bg-navy" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                    <I size={16} className="relative" /><span className="relative">{l}</span>
                  </button>
                ))}
              </div>
            </div>
            <label className="relative block">
              <span className="mb-2 block text-sm font-medium text-slate">{mode === 'road' ? 'Pickup city' : 'From (port / city)'}</span>
              <MapPin size={16} className="absolute bottom-4 left-4 text-sky-600" />
              <input value={from} onChange={(e) => setFrom(e.target.value)} placeholder={mode === 'road' ? 'e.g. Bhiwandi' : 'e.g. Nhava Sheva'} className="field !pl-10" />
            </label>
            <label className="relative block">
              <span className="mb-2 block text-sm font-medium text-slate">{mode === 'road' ? 'Delivery city' : 'To (port / city)'}</span>
              <MapPin size={16} className="absolute bottom-4 left-4 text-navy" />
              <input value={to} onChange={(e) => setTo(e.target.value)} placeholder={mode === 'road' ? 'e.g. Delhi' : 'e.g. Jebel Ali'} className="field !pl-10" />
            </label>
            <button className="group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg bg-navy px-7 font-semibold text-white transition hover:bg-sky-600">
              Continue <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}