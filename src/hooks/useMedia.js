import { useEffect, useState } from 'react'

export function useMedia(query, initial = false) {
  const [match, setMatch] = useState(() =>
    typeof window === 'undefined' ? initial : window.matchMedia(query).matches,
  )
  useEffect(() => {
    const m = window.matchMedia(query)
    const on = () => setMatch(m.matches)
    on()
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [query])
  return match
}

export const useReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)')
export const useIsMobile = () => useMedia('(max-width: 767px)')

// Heavy WebGL only where it will run smoothly.
export function useCan3D() {
  const reduced = useReducedMotion()
  const [ok] = useState(() => {
    if (typeof window === 'undefined') return false
    try {
      const c = document.createElement('canvas')
      const gl = c.getContext('webgl2') || c.getContext('webgl')
      const lowMem = navigator.deviceMemory && navigator.deviceMemory < 3
      const fewCores = navigator.hardwareConcurrency && navigator.hardwareConcurrency < 2
      return !!gl && !lowMem && !fewCores
    } catch {
      return false
    }
  })
  return ok && !reduced
}
