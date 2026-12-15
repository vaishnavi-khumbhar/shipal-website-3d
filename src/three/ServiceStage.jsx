import { Suspense, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { ServiceScene } from './ServiceModels.jsx'
import { useInViewFrameloop } from './useInViewFrameloop.js'

// Full-width interactive model stage for a service detail page (drag to orbit).
export default function ServiceStage({ slug }) {
  const state = useRef({ hover: true, mx: 0, my: 0 })
  const [ref, frameloop] = useInViewFrameloop()
  return (
    <div ref={ref} className="absolute inset-0" style={{ touchAction: 'pan-y' }}>
      <Canvas shadows="percentage" frameloop={frameloop} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }}>
        <Suspense fallback={null}>
          <ServiceScene slug={slug} state={state} stage />
        </Suspense>
        <OrbitControls makeDefault enableZoom={false} enablePan={false} minPolarAngle={0.6} maxPolarAngle={1.45} />
      </Canvas>
    </div>
  )
}