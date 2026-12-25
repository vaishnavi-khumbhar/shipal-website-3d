import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useGLTF, Line, Html } from '@react-three/drei'
import * as THREE from 'three'
import { Wake } from './Water.jsx'
import Ocean, { SUN_DIR } from './Ocean.jsx'
import { MODELS, prepared } from './models.js'

const WATERLINE = -0.57 // ship model keel sits at y=0; draft ≈ 11.4 m × 0.05

// Scroll-driven camera path (positions + look targets), progress 0 → 1.
const CAM = new THREE.CatmullRomCurve3([
  new THREE.Vector3(-7.4, 3.0, 12.2),
  new THREE.Vector3(8.6, 0.55, 6.2),
  new THREE.Vector3(3.6, 10.5, 4.4),
  new THREE.Vector3(1.75, 3.62, 1.5),
])
const TGT = new THREE.CatmullRomCurve3([
  new THREE.Vector3(-2.2, 1.0, -5.6),
  new THREE.Vector3(0.8, 1.05, 0),
  new THREE.Vector3(0.4, 0.9, 0),
  new THREE.Vector3(0.65, 3.28, 0),
])

function Ship({ progress }) {
  const { scene } = useGLTF(MODELS.ship)
  const ship = useMemo(() => prepared(scene), [scene])
  const ref = useRef()
  useFrame((s) => {
    const t = s.clock.elapsedTime
    ref.current.rotation.x = Math.sin(t * 0.55) * 0.008
    ref.current.rotation.z = Math.sin(t * 0.4 + 1) * 0.005
    ref.current.position.y = WATERLINE + Math.sin(t * 0.7) * 0.025
  })
  return (
    <group ref={ref} position={[0, WATERLINE, 0]}>
      <primitive object={ship} />
    </group>
  )
}

// The branded container that lifts out of the stack at the end of the hero.
function HeroContainer({ progress }) {
  const { scene } = useGLTF(MODELS.containerSky)
  const box = useMemo(() => prepared(scene), [scene])
  const g = useRef()
  const rig = useRef()
  const restY = WATERLINE + 1.78
  useFrame((s) => {
    const p = progress.current
    const k = THREE.MathUtils.smoothstep(p, 0.66, 0.97)
    const t = s.clock.elapsedTime
    g.current.position.y = restY + k * 2.05 + Math.sin(t * 1.2) * 0.02 * k
    g.current.rotation.y = -k * 0.55 + Math.sin(t * 0.8) * 0.02 * k
    g.current.rotation.z = Math.sin(t * 0.9) * 0.012 * k
    rig.current.visible = k > 0.01
    rig.current.position.y = g.current.position.y
    rig.current.rotation.y = g.current.rotation.y
  })
  return (
    <>
      <group ref={g} position={[0.75, restY, 0]}>
        <primitive object={box} scale={0.05} position={[0, 0, 0]} />
      </group>
      {/* crane spreader + hoist wires, shown while lifting */}
      <group ref={rig} position={[0.75, restY, 0]}>
        <mesh position={[0, 0.165, 0]} castShadow>
          <boxGeometry args={[0.6, 0.035, 0.11]} />
          <meshStandardMaterial color="#1d2257" metalness={0.6} roughness={0.4} />
        </mesh>
        {[[-0.28, -0.05], [0.28, -0.05], [-0.28, 0.05], [0.28, 0.05]].map(([x, z], i) => (
          <mesh key={i} position={[x * 0.6, 3.2, z]}>
            <cylinderGeometry args={[0.004, 0.004, 6, 4]} />
            <meshStandardMaterial color="#2a2f6e" metalness={0.7} roughness={0.3} />
          </mesh>
        ))}
      </group>
    </>
  )
}

// Animated dashed shipping lanes across the water with destination beacons.
// Placed so every destination sits in view on the right of the opening shot.
const ROUTES = [
  { to: [24, 0.03, -92], label: 'Europe', ly: 2.2 },
  { to: [34, 0.03, -58], label: 'Thailand', ly: 2.2 },
  { to: [62, 0.03, -78], label: 'USA', ly: 6.5 },
  { to: [22, 0.03, -30], label: 'Malaysia', ly: 2.2 },
  { to: [46, 0.03, -112], label: 'Vietnam', ly: 4 },
]
function Routes() {
  const lines = useRef([])
  const rings = useRef([])
  const data = useMemo(
    () =>
      ROUTES.map((r) => {
        const a = new THREE.Vector3(5.8, 0.06, 0)
        const b = new THREE.Vector3(...r.to)
        const m = a.clone().lerp(b, 0.5).add(new THREE.Vector3(-4, 0, (b.z - a.z) * 0.18))
        return { ...r, pts: new THREE.QuadraticBezierCurve3(a, m, b).getPoints(80) }
      }),
    [],
  )
  useFrame((s, dt) => {
    lines.current.forEach((l) => l && (l.material.dashOffset -= dt * 1.4))
    rings.current.forEach((r, i) => {
      if (!r) return
      const k = (s.clock.elapsedTime * 0.6 + i * 0.33) % 1
      r.scale.setScalar(1 + k * 5)
      r.material.opacity = 0.9 * (1 - k)
    })
  })
  return data.map((r, i) => (
    <group key={r.label}>
      <Line ref={(el) => (lines.current[i] = el)} points={r.pts} color="#5fd0ff" lineWidth={2} dashed dashSize={1.1} gapSize={0.7} transparent opacity={0.95} />
      <mesh position={r.to} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.35, 24]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh ref={(el) => (rings.current[i] = el)} position={[r.to[0], 0.04, r.to[2]]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.4, 0.5, 40]} />
        <meshBasicMaterial color="#0aa6e0" transparent />
      </mesh>
      <Html position={[r.to[0], r.ly ?? 2.2, r.to[2]]} center zIndexRange={[5, 0]}>
        <span className="hidden whitespace-nowrap rounded-full bg-white/90 px-3 py-1 text-[13px] font-medium text-navy shadow-lg sm:inline-block">{r.label}</span>
      </Html>
    </group>
  ))
}

function CameraRig({ progress, mobile }) {
  const { camera, pointer } = useThree()
  const pos = useMemo(() => new THREE.Vector3(), [])
  const tgt = useMemo(() => new THREE.Vector3(), [])
  const look = useRef(new THREE.Vector3(-2.2, 1.0, -5.6))
  const mouse = useRef({ x: 0, y: 0 })
  useFrame((_, dt) => {
    const p = THREE.MathUtils.clamp(progress.current, 0, 1)
    CAM.getPoint(p, pos)
    TGT.getPoint(p, tgt)
    if (mobile) {
      // pull back and re-centre for portrait screens
      pos.sub(tgt).multiplyScalar(1.3).add(tgt)
      tgt.x = THREE.MathUtils.lerp(tgt.x, 0.6, 0.85)
      tgt.y += 2.4 * (1 - THREE.MathUtils.smoothstep(p, 0.5, 0.9)) // push the ship below the copy
    }
    pos.y = Math.max(pos.y, 0.5) // never dip below the sea surface
    mouse.current.x = THREE.MathUtils.damp(mouse.current.x, pointer.x, 3, dt)
    mouse.current.y = THREE.MathUtils.damp(mouse.current.y, pointer.y, 3, dt)
    pos.x += mouse.current.x * 0.9
    pos.y += mouse.current.y * 0.45
    camera.position.lerp(pos, 1 - Math.exp(-dt * 4))
    look.current.lerp(tgt, 1 - Math.exp(-dt * 4))
    camera.lookAt(look.current)
  })
  return null
}

function Sun({ mobile }) {
  const ref = useRef()
  return (
    <directionalLight
      ref={ref}
      position={SUN_DIR.clone().multiplyScalar(24).toArray()}
      intensity={5}
      color="#fff6ea"
      castShadow
      shadow-mapSize={mobile ? [1024, 1024] : [2048, 2048]}
      shadow-camera-left={-7}
      shadow-camera-right={7}
      shadow-camera-top={6}
      shadow-camera-bottom={-6}
      shadow-camera-near={1}
      shadow-camera-far={40}
      shadow-bias={-0.0004}
      shadow-normalBias={0.02}
    />
  )
}

// Shipal cargo aircraft crossing the sky, nose first along its flight path.
function Plane() {
  const { scene } = useGLTF(MODELS.plane)
  const plane = useMemo(() => prepared(scene, { receive: false }), [scene])
  const ref = useRef()
  const curve = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(-45, 3.6, -56), new THREE.Vector3(-5, 4.5, -49), new THREE.Vector3(35, 5.5, -43), new THREE.Vector3(80, 6.6, -37),
  ]), [])
  const ahead = useMemo(() => new THREE.Vector3(), [])
  useFrame((s) => {
    const u = (s.clock.elapsedTime / 34 + 0.3) % 1
    curve.getPointAt(u, ref.current.position)
    curve.getPointAt(Math.min(u + 0.01, 1), ahead)
    if (u < 0.99) ref.current.lookAt(ahead) // object's +Z faces the direction of travel
  })
  return (
    <group ref={ref}>
      {/* model's nose points along -X; turn it to +Z so lookAt flies it nose first */}
      <primitive object={plane} scale={0.55} rotation={[0, Math.PI / 2, -0.06]} />
    </group>
  )
}

export default function HeroWorld({ progress, mobile }) {
  return (
    <>
      {/* Physically-based sky + reflective ocean (three.js Sky & Water) */}
      <Ocean mobile={mobile} />
      <hemisphereLight args={['#eef6ff', '#16407a', 1.1]} />
      <Sun mobile={mobile} />
      <Wake length={26} width={2.6} position={[-5.2 - 13, 0.012, 0]} />
      <Wake length={1.6} width={1.8} position={[5.4, 0.014, 0]} rotation={Math.PI} />
      <Ship progress={progress} />
      <HeroContainer progress={progress} />
      <Plane />
      <Routes />
      <CameraRig progress={progress} mobile={mobile} />
    </>
  )
}

useGLTF.preload(MODELS.ship)
useGLTF.preload(MODELS.containerSky)
useGLTF.preload(MODELS.plane)