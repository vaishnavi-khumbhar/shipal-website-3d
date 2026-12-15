import { useEffect, useRef, useState } from 'react'

// Only render WebGL frames while the canvas is on screen.
export function useInViewFrameloop() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '100px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, visible ? 'always' : 'never']
}
