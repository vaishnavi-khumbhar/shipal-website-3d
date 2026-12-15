import { useMemo, useRef } from 'react'
import { Suspense } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useGLTF, Environment, Lightformer } from '@react-three/drei'
import { MODELS, prepared } from './models.js'
import { useInViewFrameloop } from './useInViewFrameloop.js'

// A branded container hanging from a crane spreader; swings with scroll.
function Rig({ progress }) {
  const pivot = useRef()
  const box = useRef()
  const { scene } = useGLTF(MODELS.containerNavy)
  const ctr = useMemo(() => prepared(scene), [scene])
  const cable = useMemo(() => new THREE.MeshStandardMaterial({ color: '#2a2f6e', metalness: 0.6, roughness: 0.4 }), [])
  const steel = useMemo(() => new THREE.MeshStandardMaterial({ color: '#3c4183', metalness: 0.5, roughness: 0.45 }), [])

  useFrame((s) => {
    const t = s.clock.elapsedTime
    const p = progress.current
    pivot.current.rotation.z = Math.sin(t * 0.8) * 0.035 + (p - 0.5) * 0.18
    pivot.current.rotation.y = -0.5 + p * 1.6
    pivot.current.position.y = 1.2 - p * 0.8
    box.current.rotation.x = Math.sin(t * 0.6) * 0.02
  })

  const cablePts = [[-1.9, -0.45], [1.9, -0.45], [-1.9, 0.45], [1.9, 0.45]]
  return (
    <group ref={pivot} position={[0, 1.2, 0]}>
      {/* hoist cable up out of frame */}
      <mesh position={[0, 3.2, 0]} material={cable}><cylinderGeometry args={[0.025, 0.025, 6, 8]} /></mesh>
      {/* hook block */}
      <mesh position={[0, 0.15, 0]} material={steel}><boxGeometry args={[0.5, 0.35, 0.3]} /></mesh>
      {cablePts.map(([x, z], i) => {
        const from = new THREE.Vector3(0, 0, 0)
        const to = new THREE.Vector3(x, -1.25, z)
        const mid = from.clone().add(to).multiplyScalar(0.5)
        const len = from.distanceTo(to)
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.clone().sub(from).normalize())
        return (
          <mesh key={i} position={mid} quaternion={q} material={cable}>
            <cylinderGeometry args={[0.012, 0.012, len, 6]} />
          </mesh>
        )
      })}
      {/* spreader bar */}
      <mesh position={[0, -1.3, 0]} material={steel}><boxGeometry args={[4.4, 0.12, 1.0]} /></mesh>
      <group ref={box} position={[0, -1.36, 0]}>
        <primitive object={ctr} scale={0.377} position={[0, -1.093, 0]} />
      </group>
    </group>
  )
}

// Pull the camera back on tall/narrow screens so the container never swallows the type.
function FitCamera() {
  const { camera, size } = useThree()
  const aspect = size.width / size.height
  camera.position.z = aspect < 0.8 ? 21 : aspect < 1.3 ? 15 : aspect > 2.6 ? 12.5 : 11
  camera.updateProjectionMatrix()
  return null
}

export default function HangingContainer({ progress }) {
  const [ref, frameloop] = useInViewFrameloop()
  return (
    <div ref={ref} className="h-full w-full">
      <Canvas frameloop={frameloop} dpr={[1, 2]} camera={{ position: [0, 0, 11], fov: 34 }} gl={{ alpha: true, antialias: true }}>
        <hemisphereLight args={['#ffffff', '#a8d8f0', 1.3]} />
        <directionalLight position={[4, 6, 8]} intensity={2.4} />
        <directionalLight position={[-6, -2, 3]} intensity={0.6} color="#9ad9f7" />
        <Environment resolution={64} frames={1}>
          <Lightformer form="rect" intensity={2} position={[0, 5, 2]} rotation-x={Math.PI / 2} scale={[12, 12, 1]} />
          <Lightformer form="rect" intensity={1} color="#bfe6f6" position={[-6, 0, 3]} rotation-y={Math.PI / 2} scale={[8, 4, 1]} />
        </Environment>
        <FitCamera />
        <Suspense fallback={null}><Rig progress={progress} /></Suspense>
      </Canvas>
    </div>
  )
}
