import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import land from '../data/landDots.json'
import { useInViewFrameloop } from './useInViewFrameloop.js'

const R = 2
export function ll(lat, lon, r = R) {
  const phi = ((90 - lat) * Math.PI) / 180
  const th = ((lon + 180) * Math.PI) / 180
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th))
}

const MUMBAI = [19.08, 72.88]
// Shipal's offices.
export const HUBS = [
  { n: 'Mumbai', c: MUMBAI },
  { n: 'Delhi-NCR', c: [28.58, 77.31] },
  { n: 'Chennai', c: [13.03, 80.27] },
  { n: 'Bangkok', c: [13.75, 100.6] },
]
// Illustrative global trade lanes from Mumbai.
const LANES = [[25.2, 55.3], [51.9, 4.5], [1.3, 103.8], [31.2, 121.5], [40.7, -74.0], [-29.9, 31.0], [35.4, 139.6], [13.75, 100.6], [28.58, 77.31], [13.03, 80.27]]

function Dots() {
  const geo = useMemo(() => {
    const pos = new Float32Array(land.length * 1.5)
    for (let i = 0, j = 0; i < land.length; i += 2, j += 3) {
      const v = ll(land[i], land[i + 1], R * 1.003)
      pos[j] = v.x; pos[j + 1] = v.y; pos[j + 2] = v.z
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    return g
  }, [])
  const mat = useMemo(() => new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uSize: { value: 5.0 * Math.min(window.devicePixelRatio, 2) } },
    vertexShader: `uniform float uSize; varying float vFace;
      void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0);
        vec3 n = normalize(normalMatrix * normalize(position));
        vFace = dot(n, normalize(-mv.xyz));
        gl_PointSize = uSize * (6.0 / -mv.z); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `varying float vFace;
      void main(){ vec2 c = gl_PointCoord - .5; if(length(c) > .5) discard;
        float a = smoothstep(-.1, .45, vFace);
        gl_FragColor = vec4(mix(vec3(.30,.36,.62), vec3(.55,.86,1.0), a), .25 + a * .75); }`,
  }), [])
  return <points geometry={geo} material={mat} />
}

function Atmosphere() {
  const mat = useMemo(() => new THREE.ShaderMaterial({
    transparent: true,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    vertexShader: `varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
    fragmentShader: `varying vec3 vN; void main(){ float i = pow(0.72 - dot(vN, vec3(0.,0.,1.)), 3.0); gl_FragColor = vec4(0.03, 0.66, 0.9, 1.0) * i * 1.6; }`,
  }), [])
  return (
    <>
      <mesh>
        <sphereGeometry args={[R, 64, 64]} />
        <meshBasicMaterial color="#141846" />
      </mesh>
      <mesh scale={1.18} material={mat}><sphereGeometry args={[R, 64, 64]} /></mesh>
    </>
  )
}

function Arc({ to, delay }) {
  const { geo, mat } = useMemo(() => {
    const a = ll(...MUMBAI)
    const b = ll(...to)
    const d = a.distanceTo(b)
    const mid = a.clone().add(b).multiplyScalar(0.5).normalize().multiplyScalar(R + d * 0.35)
    const curve = new THREE.QuadraticBezierCurve3(a, mid, b)
    const g = new THREE.TubeGeometry(curve, 64, 0.008 + d * 0.002, 6, false)
    const m = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uT: { value: 0 }, uD: { value: delay } },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
      fragmentShader: `uniform float uT; uniform float uD; varying vec2 vUv;
        void main(){ float h = fract(uT * .22 + uD); float x = vUv.x;
          float head = smoothstep(h - .22, h, x) * (1. - smoothstep(h, h + .01, x));
          vec3 col = mix(vec3(.2,.55,.95), vec3(.75,.95,1.), head);
          gl_FragColor = vec4(col, .16 + head * .95); }`,
    })
    return { geo: g, mat: m }
  }, [to, delay])
  useFrame((s) => { mat.uniforms.uT.value = s.clock.elapsedTime })
  return <mesh geometry={geo} material={mat} />
}

function Hub({ c, main }) {
  const ref = useRef()
  const pos = useMemo(() => ll(c[0], c[1], R * 1.01), [c])
  const q = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), pos.clone().normalize()), [pos])
  useFrame((s) => {
    const k = (s.clock.elapsedTime * 0.8 + c[1] * 0.01) % 1
    ref.current.scale.setScalar(1 + k * 2.6)
    ref.current.material.opacity = 0.8 * (1 - k)
  })
  return (
    <group position={pos} quaternion={q}>
      <mesh><circleGeometry args={[main ? 0.045 : 0.032, 24]} /><meshBasicMaterial color="#ffffff" /></mesh>
      <mesh ref={ref}><ringGeometry args={[0.05, 0.065, 32]} /><meshBasicMaterial color="#08a8e4" transparent /></mesh>
    </group>
  )
}

function World() {
  const g = useRef()
  const drag = useRef({ on: false, x: 0, vel: 0 })
  // Start with India facing the camera.
  const base = useMemo(() => {
    const th = ((MUMBAI[1] + 180) * Math.PI) / 180
    return -Math.atan2(-Math.cos(th), Math.sin(th))
  }, [])
  const rot = useRef(base + 0.25)
  useFrame((_, dt) => {
    const d = drag.current
    if (!d.on) { d.vel *= 0.95; rot.current += dt * 0.05 + d.vel }
    g.current.rotation.y = rot.current
  })
  return (
    <group
      ref={g}
      rotation={[0.32, 0, 0]}
      onPointerDown={(e) => { drag.current.on = true; drag.current.x = e.clientX; e.target.setPointerCapture?.(e.pointerId) }}
      onPointerUp={() => (drag.current.on = false)}
      onPointerLeave={() => (drag.current.on = false)}
      onPointerMove={(e) => {
        const d = drag.current
        if (!d.on) return
        const dx = (e.clientX - d.x) * 0.006
        d.x = e.clientX
        rot.current += dx
        d.vel = dx * 0.25
      }}
    >
      <group rotation={[0, 0, 0]}>
        <Atmosphere />
        <Dots />
        {LANES.map((l, i) => <Arc key={i} to={l} delay={i * 0.137} />)}
        {HUBS.map((h, i) => <Hub key={h.n} c={h.c} main={i === 0} />)}
      </group>
    </group>
  )
}

export default function Globe() {
  const [ref, frameloop] = useInViewFrameloop()
  return (
    <div ref={ref} className="h-full w-full cursor-grab active:cursor-grabbing" style={{ touchAction: 'pan-y' }}>
      <Canvas frameloop={frameloop} dpr={[1, 2]} camera={{ position: [0, 0, 7.4], fov: 40 }} gl={{ alpha: true, antialias: true }}>
        <World />
      </Canvas>
    </div>
  )
}
