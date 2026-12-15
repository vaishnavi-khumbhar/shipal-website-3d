import { useEffect, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Water } from 'three/examples/jsm/objects/Water.js'
import { Sky } from 'three/examples/jsm/objects/Sky.js'

// Direction of the sun: low and ahead of the camera, so it lays a glitter path on the sea.
export const SUN_DIR = new THREE.Vector3(0.32, 0.36, -0.88).normalize()

/*
  Tileable wave normal map generated in code (no image download): a sum of
  directional sine waves whose frequencies are whole numbers, so the texture
  repeats seamlessly across the ocean.
*/
function makeWaterNormals(size = 256) {
  const waves = []
  let seed = 7
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
  for (let i = 0; i < 56; i++) {
    const f = 1 + Math.floor(Math.pow(rnd(), 1.6) * 22) // mostly low, some high frequency
    const a = rnd() * Math.PI * 2
    const kx = Math.round(Math.cos(a) * f), ky = Math.round(Math.sin(a) * f)
    if (!kx && !ky) continue
    waves.push({ kx, ky, amp: 1 / Math.pow(Math.hypot(kx, ky), 1.15), ph: rnd() * Math.PI * 2 })
  }
  const data = new Uint8Array(size * size * 4)
  const tau = Math.PI * 2
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let dx = 0, dy = 0
      for (const w of waves) {
        const c = Math.cos(tau * (w.kx * x + w.ky * y) / size + w.ph) * w.amp
        dx += c * w.kx
        dy += c * w.ky
      }
      const n = new THREE.Vector3(-dx * 0.09, -dy * 0.09, 1).normalize()
      const i = (y * size + x) * 4
      data[i] = (n.x * 0.5 + 0.5) * 255
      data[i + 1] = (n.y * 0.5 + 0.5) * 255
      data[i + 2] = (n.z * 0.5 + 0.5) * 255
      data[i + 3] = 255
    }
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat)
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  tex.magFilter = THREE.LinearFilter
  tex.minFilter = THREE.LinearMipmapLinearFilter
  tex.generateMipmaps = true
  tex.needsUpdate = true
  return tex
}

export default function Ocean({ mobile = false }) {
  const { gl, scene } = useThree()

  const sky = useMemo(() => {
    const s = new Sky()
    s.scale.setScalar(4000)
    const u = s.material.uniforms
    u.turbidity.value = 3.2
    u.rayleigh.value = 2.6
    u.mieCoefficient.value = 0.003
    u.mieDirectionalG.value = 0.82
    u.sunPosition.value.copy(SUN_DIR)
    return s
  }, [])

  const water = useMemo(() => {
    const res = mobile ? 256 : 512
    const w = new Water(new THREE.PlaneGeometry(3000, 3000), {
      textureWidth: res,
      textureHeight: res,
      waterNormals: makeWaterNormals(256),
      sunDirection: SUN_DIR.clone(),
      sunColor: 0xfff4e0,
      waterColor: 0x03183a,
      distortionScale: 2.2,
      fog: false,
    })
    w.rotation.x = -Math.PI / 2
    w.material.uniforms.size.value = 38 // fine ripples for our scene scale (1 unit ≈ 20 m)
    return w
  }, [mobile])

  // The physical sky is very bright: expose like a camera would (lights are raised to match).
  useEffect(() => {
    const prev = gl.toneMappingExposure
    gl.toneMappingExposure = 0.42
    return () => { gl.toneMappingExposure = prev }
  }, [gl])

  // Image-based lighting from the same sky, so the ship picks up its colours.
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl)
    const sc = new THREE.Scene()
    const s = sky.clone()
    s.scale.setScalar(100)
    sc.add(s)
    const rt = pmrem.fromScene(sc)
    const prevEnv = scene.environment
    scene.environment = rt.texture
    return () => {
      scene.environment = prevEnv
      rt.dispose()
      pmrem.dispose()
    }
  }, [gl, scene, sky])

  useFrame((_, dt) => {
    water.material.uniforms.time.value += dt * 0.55
  })

  return (
    <>
      <primitive object={sky} />
      <primitive object={water} />
    </>
  )
}