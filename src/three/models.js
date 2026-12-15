import { useGLTF } from '@react-three/drei'

// Shipal's GLB models (authored in /model-studio, meshopt + WebP compressed).
const base = import.meta.env.BASE_URL
// .glb normally; VITE_MODEL_EXT=json for hosts that can't serve .glb (embedded glTF JSON).
const ext = import.meta.env.VITE_MODEL_EXT || 'glb'
export const MODELS = {
  ship: `${base}models/ship.${ext}`,
  plane: `${base}models/plane.${ext}`,
  truck: `${base}models/truck.${ext}`,
  rack: `${base}models/rack.${ext}`,
  containerSky: `${base}models/container-sky.${ext}`,
  containerNavy: `${base}models/container-navy.${ext}`,
  containerWhite: `${base}models/container-white.${ext}`,
}

export function preload(...keys) {
  keys.forEach((k) => useGLTF.preload(MODELS[k]))
}

// Clone a loaded scene and switch shadows on.
export function prepared(scene, { cast = true, receive = true } = {}) {
  const s = scene.clone(true)
  s.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = cast
      o.receiveShadow = receive
    }
  })
  return s
}
