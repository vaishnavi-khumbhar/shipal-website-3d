import { useState } from 'react'
import { Img } from './ui.jsx'

/* HD service photos — the same ones used on the Home services slider and the Services page.
   Local files live in public/images; air freight comes from Unsplash (free licence).
   If a photo can't load, the service's own photo is shown instead. */
const BASE = import.meta.env.BASE_URL
const us = (id, w) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`
const hd = (id, pos = 'center') => ({ src: us(id, 1600), srcSet: [900, 1600, 2400].map((w) => `${us(id, w)} ${w}w`).join(', '), pos })
const local = (file, pos = 'center') => ({ src: `${BASE}images/${file}`, pos })

export const SERVICE_PHOTOS = {
  'ocean-freight': local('svc-ocean.png'), // aerial view of a container ship
  'air-freight': hd('photo-1787289434954-795edf0255b7'), // cargo airplane against a bright orange sky
  warehousing: local('svc-warehouse.png', 'center 60%'), // forklift in a modern warehouse
}

export default function ServicePhoto({ s, className = '', imgClassName = '', sizes = '100vw', priority = false }) {
  const p = SERVICE_PHOTOS[s.slug]
  const [failed, setFailed] = useState(false)
  if (!p || failed) return <Img image={s.img} priority={priority} className={`absolute inset-0 ${className}`} sizes={sizes} imgClassName={imgClassName} />
  return (
    <img
      src={p.src}
      srcSet={p.srcSet}
      sizes={sizes}
      alt={s.title}
      loading={priority ? 'eager' : 'lazy'}
      fetchpriority={priority ? 'high' : 'auto'}
      onError={() => setFailed(true)}
      style={{ objectPosition: p.pos }}
      className={`absolute inset-0 h-full w-full object-cover ${className} ${imgClassName}`}
    />
  )
}