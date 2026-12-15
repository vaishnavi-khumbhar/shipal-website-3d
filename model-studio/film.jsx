// Renders the "Cinematic" background film from the same 3D world as the hero.
// Driven frame-by-frame by model-studio/film.py (Playwright clock + ffmpeg).
import { createRoot } from 'react-dom/client'
import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import HeroWorld from '../src/three/HeroWorld.jsx'
import '../src/styles/index.css'

const DUR = 8
function Driver({ progress }) {
  const t0 = useRef(null)
  useFrame((s) => {
    if (!window.__go) return
    if (t0.current === null) t0.current = s.clock.elapsedTime
    const t = Math.min(Math.max((s.clock.elapsedTime - t0.current - 1.5) / DUR, 0), 1)
    const e = t * t * (3 - 2 * t)
    progress.current = 0.02 + e * 0.3
  })
  return null
}
function App() {
  const progress = useRef(0.02)
  return (
    <Canvas shadows dpr={1} camera={{ fov: 30, near: 0.1, far: 700 }} gl={{ preserveDrawingBuffer: true, antialias: true }}
      onCreated={() => (window.__ready = true)}>
      <Suspense fallback={null}>
        <HeroWorld progress={progress} />
        <Driver progress={progress} />
      </Suspense>
    </Canvas>
  )
}
createRoot(document.getElementById('r')).render(<App />)
