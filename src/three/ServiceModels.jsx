import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useGLTF, PerspectiveCamera, ContactShadows, Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import { MODELS, prepared } from './models.js'

// Normalise any model: scale its largest side to `size`, centre it, rest it on y=0.
function useFitted(url, size) {
  const { scene } = useGLTF(url)
  return useMemo(() => {
    const s = prepared(scene)
    const box = new THREE.Box3().setFromObject(s)
    const dim = box.getSize(new THREE.Vector3())
    const k = size / Math.max(dim.x, dim.y, dim.z)
    const c = box.getCenter(new THREE.Vector3())
    const wrap = new THREE.Group()
    s.position.set(-c.x, -box.min.y, -c.z)
    wrap.add(s)
    wrap.scale.setScalar(k)
    wrap.userData.h = dim.y * k
    return wrap
  }, [scene, size])
}

const CONFIG = {
  'ocean-freight': { url: MODELS.ship, size: 3.4, cam: [3.2, 1.9, 3.6], y: 0, spin: 0.12 },
  'air-freight': { url: MODELS.plane, size: 3.1, cam: [3, 1.7, 3.4], y: 0.55, spin: 0.15, fly: true },
  'road-transport': { url: MODELS.truck, size: 3.2, cam: [3.1, 1.7, 3.4], y: 0, spin: 0.14 },
  'customs-clearance': { url: MODELS.containerNavy, size: 2.9, cam: [3.1, 1.6, 2.9], y: 0, spin: 0.1, doors: true },
  warehousing: { url: MODELS.rack, size: 2.3, cam: [2.8, 1.9, 3.3], y: 0, spin: 0.13 },
}

export function ServiceScene({ slug, state, stage = false }) {
  const cfg = CONFIG[slug]
  const model = useFitted(cfg.url, cfg.size)
  // On the big detail-page stage, pull the camera back and aim at the model's middle so it is never cut off.
  const ty = stage ? cfg.y + model.userData.h * 0.5 : 0.55
  const camPos = stage ? cfg.cam.map((v, i) => (i === 1 ? v * 1.1 + ty * 0.3 : v * 1.2)) : cfg.cam
  const controls = useThree((st) => st.controls)
  useEffect(() => {
    if (stage && controls) { controls.target.set(0, ty, 0); controls.update() }
  }, [stage, controls, ty])
  const spin = useRef()
  const lift = useRef()
  const doors = useMemo(() => {
    if (!cfg.doors) return []
    const out = []
    model.traverse((o) => (o.name === 'DoorL' || o.name === 'DoorR') && out.push(o))
    return out
  }, [model, cfg.doors])
  const scan = useRef()

  useFrame((s, dt) => {
    const { hover, mx, my } = state.current
    const t = s.clock.elapsedTime
    const target = hover ? 1 : 0
    lift.current.userData.h = THREE.MathUtils.damp(lift.current.userData.h || 0, target, 4, dt)
    const h = lift.current.userData.h
    spin.current.rotation.y += dt * cfg.spin * (1 + h * 3)
    lift.current.rotation.x = THREE.MathUtils.damp(lift.current.rotation.x, my * 0.18 * h, 5, dt)
    lift.current.rotation.z = THREE.MathUtils.damp(lift.current.rotation.z, -mx * 0.18 * h, 5, dt)
    lift.current.position.y = cfg.y + h * 0.18 + (cfg.fly ? Math.sin(t * 1.2) * 0.06 : 0)
    if (cfg.fly) spin.current.rotation.z = Math.sin(t * 0.9) * 0.06
    doors.forEach((d) => {
      const dir = d.name === 'DoorL' ? 1 : -1
      d.rotation.y = THREE.MathUtils.damp(d.rotation.y, dir * h * 1.75, 3, dt)
    })
    if (scan.current) {
      scan.current.position.x = Math.sin(t * 1.4) * 1.25
      scan.current.material.opacity = 0.18 + h * 0.3
    }
  })

  return (
    <>
      <PerspectiveCamera makeDefault position={camPos} fov={32} onUpdate={(c) => c.lookAt(0, ty, 0)} />
      <hemisphereLight args={['#ffffff', '#9cc6e4', 0.9]} />
      <directionalLight position={[4, 6, 3]} intensity={2.2} castShadow shadow-mapSize={[512, 512]} />
      <directionalLight position={[-4, 2, -3]} intensity={0.6} color="#9fdcf7" />
      <Environment resolution={64} frames={1}>
        <Lightformer form="rect" intensity={2} position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={[10, 10, 1]} />
        <Lightformer form="rect" intensity={1} color="#bfe6f6" position={[-5, 1, 2]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} />
      </Environment>
      <group ref={lift}>
        <group ref={spin}>
          <primitive object={model} />
          {cfg.doors && (
            <mesh ref={scan} position={[0, 0.6, 0]} rotation={[0, Math.PI / 2, 0]}>
              <planeGeometry args={[1.5, 1.6]} />
              <meshBasicMaterial color="#0aa6e0" transparent opacity={0.2} side={THREE.DoubleSide} depthWrite={false} />
            </mesh>
          )}
        </group>
      </group>
      <ContactShadows position={[0, 0.001, 0]} opacity={0.42} scale={6} blur={2.6} far={2.5} resolution={256} color="#1d2257" />
    </>
  )
}

Object.values(CONFIG).forEach((c) => useGLTF.preload(c.url))