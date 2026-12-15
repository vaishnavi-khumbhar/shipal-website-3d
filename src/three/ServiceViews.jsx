import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { View } from '@react-three/drei'
import { ServiceScene } from './ServiceModels.jsx'
import { useInViewFrameloop } from './useInViewFrameloop.js'

// One WebGL canvas for all service cards; each card hosts a drei <View>.
export function ViewsPort({ eventSource }) {
  const [ref, frameloop] = useInViewFrameloop()
  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 z-10">
      <Canvas
        shadows="percentage"
        frameloop={frameloop}
        dpr={[1, 1.75]}
        eventSource={eventSource}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        gl={{ antialias: true, alpha: true }}
      >
        <View.Port />
      </Canvas>
    </div>
  )
}

export function CardView({ slug, state }) {
  return (
    <View className="absolute inset-0">
      <Suspense fallback={null}>
        <ServiceScene slug={slug} state={state} />
      </Suspense>
    </View>
  )
}

export default ViewsPort
