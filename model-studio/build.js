// Shipal model studio — procedural, real-world-proportioned models exported to GLB.
// Units are metres. Everything is original geometry (no third-party assets).
import * as THREE from 'three'
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js'
import { mergeGeometries as _merge } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
// Merge anything: normalise to non-indexed position/normal/uv first.
function mergeGeometries(list) {
  return _merge(list.map((g) => {
    const n = g.index ? g.toNonIndexed() : g
    const out = new THREE.BufferGeometry()
    out.setAttribute('position', n.attributes.position)
    if (!n.attributes.normal) n.computeVertexNormals()
    out.setAttribute('normal', n.attributes.normal)
    out.setAttribute('uv', n.attributes.uv || new THREE.Float32BufferAttribute(new Float32Array(n.attributes.position.count * 2), 2))
    return out
  }))
}
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import logoWhiteUrl from '../src/assets/shipal-logo-white.png'
import logoUrl from '../src/assets/shipal-logo.png'

const C = {
  navy: '#343a7e', navyDeep: '#1d2257', sky: '#0aa6e0', skyDeep: '#0a7fc0', white: '#e9eef3',
  grey: '#9aa3ad', steel: '#5c6670', galv: '#a9b0b6', rust: '#7c2f2b', black: '#16181d',
}

const loadImg = (src) => new Promise((r) => { const i = new Image(); i.onload = () => r(i); i.src = src })
let LOGO_W, LOGO

/* ---------- materials & textures ---------- */
const mats = new Map()
function paint(color, rough = 0.55, metal = 0.35, extra = {}) {
  const k = color + rough + metal + JSON.stringify(Object.keys(extra))
  if (!extra.map && mats.has(k)) return mats.get(k)
  const m = new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra })
  if (!extra.map) mats.set(k, m)
  return m
}

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas')
  c.width = w; c.height = h
  draw(c.getContext('2d'), w, h)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

/* ---------- geometry helpers ---------- */
// Trapezoidal corrugated sheet: length along X, height along Y, ribs stand out along +Z.
function corrugated(length, height, pitch = 0.278, depth = 0.036, thick = 0.006) {
  const n = Math.max(1, Math.round(length / pitch))
  const p = length / n
  const wave = []
  for (let i = 0; i < n; i++) {
    const x = -length / 2 + i * p
    wave.push([x, 0], [x + p * 0.3, 0], [x + p * 0.4, depth], [x + p * 0.8, depth], [x + p * 0.9, 0])
  }
  wave.push([length / 2, 0])
  const s = new THREE.Shape()
  s.moveTo(wave[0][0], wave[0][1])
  wave.slice(1).forEach(([x, y]) => s.lineTo(x, y))
  for (let i = wave.length - 1; i >= 0; i--) s.lineTo(wave[i][0], wave[i][1] - thick)
  const g = new THREE.ExtrudeGeometry(s, { depth: height, bevelEnabled: false, curveSegments: 1 })
  g.rotateX(-Math.PI / 2) // extrusion → +Y, depth → -Z
  g.scale(1, 1, -1) // ribs toward +Z
  g.translate(0, -height / 2, 0)
  return g
}

function box(w, h, d, x = 0, y = 0, z = 0) {
  const g = new THREE.BoxGeometry(w, h, d)
  g.translate(x, y, z)
  return g
}

function mesh(geo, material, name) {
  const m = new THREE.Mesh(geo, material)
  if (name) m.name = name
  m.castShadow = true
  m.receiveShadow = true
  return m
}

function group(name, ...children) {
  const g = new THREE.Group()
  g.name = name
  children.forEach((c) => c && g.add(c))
  return g
}

/* ---------- 40ft high-cube shipping container ---------- */
const CL = 12.19, CH = 2.9, CW = 2.44

function containerDecal(color, dark) {
  return canvasTex(1024, 300, (g, w, h) => {
    g.clearRect(0, 0, w, h)
    const img = dark ? LOGO_W : LOGO
    const lw = 560, lh = (img.height / img.width) * lw
    g.drawImage(img, (w - lw) / 2, (h - lh) / 2 + 10, lw, lh)
  })
}
function idDecal(dark) {
  return canvasTex(512, 160, (g, w, h) => {
    g.clearRect(0, 0, w, h)
    g.fillStyle = dark ? '#ffffff' : '#1d2257'
    g.font = 'bold 54px Arial'
    g.fillText('SHPL 240159', 18, 62)
    g.strokeStyle = g.fillStyle; g.lineWidth = 4
    g.strokeRect(372, 18, 52, 58); g.fillText('2', 383, 66)
    g.font = 'bold 42px Arial'
    g.fillText('45G1', 18, 130)
  })
}

function buildContainer({ color = C.sky, logo = true, open = false, name = 'Container' } = {}) {
  const dark = new THREE.Color(color).getHSL({}).l < 0.62
  const body = paint(color, 0.52, 0.32)
  const frame = paint(new THREE.Color(color).multiplyScalar(0.72).getStyle(), 0.6, 0.35)
  const steel = paint(C.galv, 0.35, 0.85)
  const castM = paint('#2a2d33', 0.7, 0.5)
  const floorM = paint('#4b3a2a', 0.9, 0)
  const parts = []
  const fr = []
  const innerL = CL - 0.3, innerH = CH - 0.3
  // side walls
  const side = corrugated(innerL, innerH)
  parts.push(side.clone().translate(0, CH / 2, CW / 2 - 0.04))
  parts.push(side.clone().rotateY(Math.PI).translate(0, CH / 2, -CW / 2 + 0.04))
  // front end wall
  parts.push(corrugated(CW - 0.3, innerH, 0.3, 0.04).rotateY(-Math.PI / 2).translate(-CL / 2 + 0.06, CH / 2, 0))
  // roof (shallow corrugation)
  parts.push(corrugated(CL - 0.2, CW - 0.12, 0.5, 0.018).rotateX(-Math.PI / 2).translate(0, CH - 0.03, 0))
  // frame: rails, posts, cross members
  for (const s of [-1, 1]) {
    fr.push(box(CL, 0.13, 0.1, 0, CH - 0.065, s * (CW / 2 - 0.05)))
    fr.push(box(CL, 0.17, 0.08, 0, 0.085, s * (CW / 2 - 0.04)))
    for (const e of [-1, 1]) fr.push(box(0.16, CH, 0.16, e * (CL / 2 - 0.08), CH / 2, s * (CW / 2 - 0.08)))
  }
  for (const e of [-1, 1]) {
    fr.push(box(0.12, 0.2, CW, e * (CL / 2 - 0.06), CH - 0.1, 0))
    fr.push(box(0.12, 0.2, CW, e * (CL / 2 - 0.06), 0.1, 0))
  }
  for (let i = 0; i < 24; i++) fr.push(box(0.08, 0.1, CW - 0.1, -CL / 2 + 0.4 + i * (CL - 0.8) / 23, 0.05, 0))
  // corner castings
  const casts = []
  for (const e of [-1, 1]) for (const s of [-1, 1]) for (const y of [0.06, CH - 0.06])
    casts.push(box(0.18, 0.12, 0.165, e * (CL / 2 - 0.09), y, s * (CW / 2 - 0.08)))
  const obj = group(name,
    mesh(mergeGeometries(parts), body, 'Walls'),
    mesh(mergeGeometries(fr), frame, 'Frame'),
    mesh(mergeGeometries(casts), castM, 'Castings'),
    mesh(box(CL - 0.2, 0.04, CW - 0.2, 0, 0.17, 0), floorM, 'Floor'),
  )
  // doors (each leaf is its own node, pivoting on the hinge so it can be animated open)
  const leafW = CW / 2 - 0.08
  for (const s of [-1, 1]) {
    const pivot = new THREE.Group()
    pivot.name = s < 0 ? 'DoorL' : 'DoorR'
    pivot.position.set(CL / 2 - 0.02, 0, s * (CW / 2 - 0.08))
    const leaf = []
    leaf.push(corrugated(leafW - 0.06, CH - 0.36, 0.24, 0.028).rotateY(Math.PI / 2).translate(0.01, CH / 2, -s * leafW / 2))
    leaf.push(box(0.06, CH - 0.3, 0.07, 0, CH / 2, -s * 0.035), box(0.06, CH - 0.3, 0.07, 0, CH / 2, -s * (leafW - 0.035)))
    leaf.push(box(0.06, 0.08, leafW, 0, 0.19, -s * leafW / 2), box(0.06, 0.08, leafW, 0, CH - 0.19, -s * leafW / 2))
    const hw = []
    for (const k of [0.27, 0.73]) {
      const z = -s * leafW * k
      const bar = new THREE.CylinderGeometry(0.018, 0.018, CH - 0.2, 10).translate(0.07, CH / 2, z)
      hw.push(bar)
      for (const y of [0.55, 1.45, 2.35]) hw.push(box(0.05, 0.05, 0.08, 0.06, y, z))
      hw.push(box(0.06, 0.1, 0.12, 0.06, 0.14, z), box(0.06, 0.1, 0.12, 0.06, CH - 0.14, z))
      hw.push(box(0.04, 0.4, 0.035, 0.1, 1.15, z + s * 0.07).rotateX(0)) // handle
      hw.push(box(0.04, 0.04, 0.16, 0.1, 1.36, z + s * 0.03))
    }
    for (const y of [0.45, 1.45, 2.45]) hw.push(box(0.1, 0.12, 0.08, -0.02, y, 0))
    pivot.add(mesh(mergeGeometries(leaf), body, 'Leaf'), mesh(mergeGeometries(hw), steel, 'Hardware'))
    if (open) pivot.rotation.y = s * -1.75
    obj.add(pivot)
  }
  // branding decals
  if (logo) {
    const dm = new THREE.MeshStandardMaterial({ map: containerDecal(color, dark), transparent: true, roughness: 0.5, metalness: 0.2, polygonOffset: true, polygonOffsetFactor: -2 })
    const im = new THREE.MeshStandardMaterial({ map: idDecal(dark), transparent: true, roughness: 0.5, metalness: 0.2, polygonOffset: true, polygonOffsetFactor: -2 })
    for (const s of [-1, 1]) {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 1.88), dm)
      p.position.set(-0.4, CH / 2 + 0.05, s * (CW / 2 + 0.003))
      if (s < 0) p.rotation.y = Math.PI
      p.name = 'Logo'
      obj.add(p)
      const id = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.5), im)
      id.position.set(s > 0 ? CL / 2 - 1.3 : -CL / 2 + 1.3, CH - 0.55, s * (CW / 2 + 0.003))
      if (s < 0) id.rotation.y = Math.PI
      obj.add(id)
    }
  }
  return obj
}

/* ---------- container ship ---------- */
function rng(seed) { return () => ((seed = (seed * 16807) % 2147483647) / 2147483647) }

function hullGeometry(L, B, D) {
  const N = 110, M = 28
  const pos = [], col = [], idx = []
  const cNavy = new THREE.Color(C.navyDeep), cSky = new THREE.Color(C.sky), cRed = new THREE.Color(C.rust), cBlack = new THREE.Color(C.black)
  const draft = D * 0.6
  const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
  const ring = []
  for (let i = 0; i <= N; i++) {
    const t = i / N
    const x = -L / 2 + t * L
    const r = []
    for (let j = 0; j <= M; j++) {
      // j: 0 port deck → M/2 keel → M starboard deck
      const a = j / M
      const side = a < 0.5 ? 1 : -1
      const zz = Math.abs(a - 0.5) * 2 // 1 at deck, 0 at keel
      const z = Math.pow(zz, 0.9) * D
      const zn = z / D
      let f = 1
      if (t > 0.78) { const u = (1 - t) / 0.22; f = Math.pow(Math.max(u, 0), 0.55 + 0.9 * (1 - zn)) }
      if (t < 0.14) { const u = t / 0.14; f = zn > 0.55 ? 0.82 + 0.18 * u : Math.pow(u, 0.55 + 1.6 * (0.55 - zn)) * (0.82 + 0.18 * u) }
      const bilge = 3.2
      const sect = z < bilge ? Math.sqrt(Math.max(0, 1 - Math.pow((bilge - z) / bilge, 2))) : 1
      let hb = (B / 2) * f * (0.08 + 0.92 * sect)
      if (t > 0.78) hb *= 1 + 0.08 * zn * sm(0.8, 1, t) // bow flare
      let xx = x + (t > 0.8 ? zn * 9 * sm(0.8, 1, t) : 0) // raked stem
      if (t < 0.06) xx = x - zn * 2.5 * (1 - t / 0.06) // stern overhang
      // bulbous bow
      if (t > 0.94 && zn < 0.42) { const k = Math.sin((zn / 0.42) * Math.PI); xx += 4.5 * k * sm(0.94, 1, t); hb = Math.max(hb, 1.6 * k * (1 - sm(0.985, 1, t))) }
      r.push([xx, z, side * hb])
    }
    ring.push(r)
  }
  ring.forEach((r) => r.forEach(([x, z, y]) => {
    pos.push(x, z, y)
    const c = z < draft - 0.4 ? cRed : z < draft + 0.9 ? cBlack : z > D - 1.6 && z < D - 0.7 ? cSky : cNavy
    col.push(c.r, c.g, c.b)
  }))
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) {
    const a = i * (M + 1) + j, b = a + M + 1
    idx.push(a, b, a + 1, b, b + 1, a + 1)
  }
  // transom
  const s0 = 0, center = pos.length / 3
  const r0 = ring[0]
  const cz = r0.reduce((s, p) => s + p[1], 0) / r0.length
  pos.push(r0[0][0], cz, 0); col.push(cNavy.r, cNavy.g, cNavy.b)
  for (let j = 0; j < M; j++) idx.push(center, s0 + j + 1, s0 + j)
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3))
  g.setIndex(idx)
  g.computeVertexNormals()
  // deck surface from deck-edge outline
  const sh = new THREE.Shape()
  ring.forEach((r, i) => (i === 0 ? sh.moveTo(r[0][0], r[0][2]) : sh.lineTo(r[0][0], r[0][2])))
  for (let i = ring.length - 1; i >= 0; i--) sh.lineTo(ring[i][M][0], ring[i][M][2])
  const deck = new THREE.ShapeGeometry(sh, 2).rotateX(Math.PI / 2).translate(0, D, 0)
  return { hull: g, deck, ring }
}

function windowsTex(cols, rows, lit = false) {
  return canvasTex(512, 256, (g, w, h) => {
    g.fillStyle = '#eef2f6'; g.fillRect(0, 0, w, h)
    const cw = w / cols, rh = h / rows
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      g.fillStyle = lit && (r * 7 + c * 3) % 5 === 0 ? '#9fd8f2' : '#2b3345'
      g.fillRect(c * cw + cw * 0.2, r * rh + rh * 0.3, cw * 0.6, rh * 0.42)
    }
  })
}

function stripesTex() {
  const t = canvasTex(256, 64, (g, w, h) => {
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h)
    for (let i = 0; i < 32; i++) { g.fillStyle = i % 2 ? 'rgba(0,0,0,.16)' : 'rgba(255,255,255,0)'; g.fillRect(i * 8, 0, 4, h) }
    g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(0, 0, w, 4); g.fillRect(0, h - 4, w, 4); g.fillRect(0, 0, 4, h); g.fillRect(w - 4, 0, 4, h)
  })
  return t
}

function buildShip() {
  const L = 200, B = 32.2, D = 19
  const ship = group('ContainerShip')
  const { hull, deck } = hullGeometry(L, B, D)
  ship.add(mesh(hull, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45, metalness: 0.3, side: THREE.DoubleSide }), 'Hull'))
  ship.add(mesh(deck, paint('#5d6b63', 0.8, 0.2, { side: THREE.DoubleSide }), 'Deck'))
  // forecastle + breakwater
  const fc = []
  fc.push(box(18, 2.4, B * 0.62, 84, D + 1.2, 0))
  const bw = new THREE.Shape(); bw.moveTo(-1, -12); bw.lineTo(3, 0); bw.lineTo(-1, 12); bw.lineTo(-1.4, 12); bw.lineTo(2.4, 0); bw.lineTo(-1.4, -12)
  fc.push(new THREE.ExtrudeGeometry(bw, { depth: 3.2, bevelEnabled: false }).rotateX(-Math.PI / 2).translate(74, D, 0))
  ship.add(mesh(mergeGeometries(fc), paint(C.navyDeep, 0.5, 0.3), 'Forecastle'))
  // hatch covers & lashing bridges
  const hatch = [], lash = []
  const bays = []
  for (let x = -52; x <= 64; x += 13.4) bays.push(x)
  bays.forEach((x) => {
    hatch.push(box(12.6, 0.9, B * 0.86, x, D + 0.45, 0))
    lash.push(box(0.4, 6, 0.4, x + 6.7, D + 3, B / 2 - 1), box(0.4, 6, 0.4, x + 6.7, D + 3, -B / 2 + 1), box(0.6, 0.3, B - 2, x + 6.7, D + 6, 0), box(0.6, 0.3, B - 2, x + 6.7, D + 3.2, 0))
  })
  ship.add(mesh(mergeGeometries(hatch), paint('#4d5b55', 0.7, 0.3), 'Hatches'))
  ship.add(mesh(mergeGeometries(lash), paint('#c9ced3', 0.5, 0.6), 'LashingBridges'))
  // container stacks (merged per colour)
  const palette = [[C.navy, 5], [C.sky, 4], [C.white, 3], [C.skyDeep, 2], [C.grey, 2], [C.navyDeep, 2]]
  const bag = palette.flatMap(([c, w]) => Array(w).fill(c))
  const r = rng(42)
  const byColor = new Map()
  const stripe = stripesTex()
  bays.forEach((x, bi) => {
    const rows = 13
    const bowTaper = bi >= bays.length - 2 ? (bi === bays.length - 1 ? 3 : 1) : 0
    for (let row = 0; row < rows; row++) {
      if (row < bowTaper || row >= rows - bowTaper) continue
      const z = (row - (rows - 1) / 2) * 2.45
      const base = bi === bays.length - 1 ? 2 : bi === 0 ? 5 : 4
      const tiers = Math.max(1, base + Math.floor(r() * 3) - (Math.abs(row - 6) > 5 ? 1 : 0))
      for (let tier = 0; tier < tiers; tier++) {
        const col = bag[Math.floor(r() * bag.length)]
        const g = box(12.1, 2.55, 2.38, x, D + 0.9 + 1.3 + tier * 2.6, z)
        if (!byColor.has(col)) byColor.set(col, [])
        byColor.get(col).push(g)
      }
    }
  })
  byColor.forEach((list, col) => ship.add(mesh(mergeGeometries(list), new THREE.MeshStandardMaterial({ color: col, map: stripe, roughness: 0.55, metalness: 0.3 }), 'Containers')))
  // accommodation block + bridge
  const acc = group('Superstructure')
  const ax = -70
  const winT = windowsTex(10, 6, true)
  const white = paint('#f1f4f7', 0.45, 0.2)
  const tiers = [[16, B * 0.62, 3.0], [14, B * 0.6, 3.0], [14, B * 0.58, 3.0], [13, B * 0.56, 3.0], [13, B * 0.55, 3.0], [12, B * 0.54, 3.0]]
  let y = D
  tiers.forEach(([l, w, h], i) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(l, h, w), [white, white, white, white, paint('#f1f4f7', 0.45, 0.2, { map: windowsTex(12, 1, i % 2 === 0) }), paint('#f1f4f7', 0.45, 0.2, { map: windowsTex(12, 1, i % 2 === 1) })])
    m.position.set(ax, y + h / 2, 0); m.castShadow = m.receiveShadow = true
    acc.add(m)
    acc.add(mesh(box(l + 1.2, 0.25, w + 1.2, ax, y + h, 0), white))
    y += h
  })
  // navigation bridge spanning the beam with wings
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(9, 3.2, B + 1.5), [paint('#f1f4f7', 0.4, 0.2, { map: winT }), white, white, white, white, white])
  bridge.position.set(ax + 1, y + 1.6, 0); bridge.castShadow = true
  acc.add(bridge)
  acc.add(mesh(box(9.6, 0.3, B + 2, ax + 1, y + 3.3, 0), white))
  acc.add(mesh(box(0.25, 1.1, B + 1.5, ax + 5.6, y + 0.55, 0), paint('#1f2633', 0.2, 0.6)))
  // radar mast
  const mast = []
  mast.push(new THREE.CylinderGeometry(0.35, 0.45, 9, 10).translate(ax - 1, y + 7.5, 0))
  mast.push(box(0.4, 0.4, 7, ax - 1, y + 9, 0), box(0.4, 0.4, 5, ax - 1, y + 11, 0))
  mast.push(box(4.5, 0.3, 0.6, ax - 1, y + 12.2, 0))
  acc.add(mesh(mergeGeometries(mast), paint('#e9edf1', 0.45, 0.4), 'Mast'))
  ship.add(acc)
  // funnel with Shipal livery
  const fs = new THREE.Shape()
  const fw = 7, fd = 4.4, rr = 1.6
  fs.moveTo(-fw / 2 + rr, -fd / 2); fs.lineTo(fw / 2 - rr, -fd / 2); fs.quadraticCurveTo(fw / 2, -fd / 2, fw / 2, -fd / 2 + rr)
  fs.lineTo(fw / 2, fd / 2 - rr); fs.quadraticCurveTo(fw / 2, fd / 2, fw / 2 - rr, fd / 2); fs.lineTo(-fw / 2 + rr, fd / 2)
  fs.quadraticCurveTo(-fw / 2, fd / 2, -fw / 2, fd / 2 - rr); fs.lineTo(-fw / 2, -fd / 2 + rr); fs.quadraticCurveTo(-fw / 2, -fd / 2, -fw / 2 + rr, -fd / 2)
  const funnel = new THREE.ExtrudeGeometry(fs, { depth: 11, bevelEnabled: true, bevelSize: 0.2, bevelThickness: 0.2, bevelSegments: 2 }).rotateX(-Math.PI / 2)
  ship.add(mesh(funnel.clone().translate(ax - 12, D + 10, 0), paint(C.navy, 0.45, 0.35), 'Funnel'))
  ship.add(mesh(new THREE.ExtrudeGeometry(fs, { depth: 2, bevelEnabled: false }).rotateX(-Math.PI / 2).scale(1.04, 1, 1.04).translate(ax - 12, D + 16.5, 0), paint(C.sky, 0.4, 0.3), 'FunnelBand'))
  ship.add(mesh(new THREE.ExtrudeGeometry(fs, { depth: 0.8, bevelEnabled: false }).rotateX(-Math.PI / 2).scale(1.05, 1, 1.05).translate(ax - 12, D + 21, 0), paint(C.black, 0.6, 0.3), 'FunnelTop'))
  ship.add(mesh(box(8, 10, 6, ax - 12, D + 5, 0), white))
  // logo on funnel band sides
  const fl = new THREE.MeshStandardMaterial({ map: canvasTex(512, 160, (g, w, h) => { const lw = 440; g.drawImage(LOGO_W, (w - lw) / 2, (h - lw * LOGO_W.height / LOGO_W.width) / 2, lw, lw * LOGO_W.height / LOGO_W.width) }), transparent: true, polygonOffset: true, polygonOffsetFactor: -2 })
  for (const s of [-1, 1]) {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 2), fl)
    p.position.set(ax - 12, D + 13.6, s * (fd / 2 + 0.25)); if (s < 0) p.rotation.y = Math.PI
    ship.add(p)
  }
  // hull name at the bow
  const nameT = canvasTex(1024, 200, (g, w, h) => { g.fillStyle = '#ffffff'; g.font = 'bold 150px Arial'; g.textAlign = 'center'; g.fillText('SHIPAL', w / 2, 158) })
  const nm = new THREE.MeshStandardMaterial({ map: nameT, transparent: true, polygonOffset: true, polygonOffsetFactor: -2 })
  for (const s of [-1, 1]) {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(14, 2.8), nm)
    p.position.set(76, D - 3.6, s * (B * 0.405)); p.rotation.y = s > 0 ? 0.22 : Math.PI - 0.22
    ship.add(p)
  }
  // bow mast
  ship.add(mesh(new THREE.CylinderGeometry(0.25, 0.35, 10, 8).translate(90, D + 7, 0), paint('#e9edf1', 0.4, 0.4)))
  ship.scale.setScalar(0.05) // 1 unit = 20 m → 10 units long
  return ship
}

/* ---------- cargo aircraft ---------- */
function buildPlane() {
  const plane = group('CargoPlane')
  const white = paint('#f3f6f9', 0.35, 0.25)
  // fuselage: lathe profile along +Y then laid along +X
  const prof = []
  const len = 68, R = 3.2
  for (let i = 0; i <= 60; i++) {
    const t = i / 60
    let r = R
    if (t < 0.12) r = R * Math.sqrt(1 - Math.pow(1 - t / 0.12, 2))
    if (t > 0.78) r = R * (1 - 0.78 * ((t - 0.78) / 0.22) ** 1.3)
    prof.push(new THREE.Vector2(Math.max(r, 0.05), t * len))
  }
  const fus = new THREE.LatheGeometry(prof, 40)
  fus.rotateZ(-Math.PI / 2) // Y → X
  fus.translate(-len / 2, 0, 0)
  // tail upsweep
  const p = fus.attributes.position
  const col = []
  const navy = new THREE.Color(C.navyDeep), sky = new THREE.Color(C.sky), wh = new THREE.Color('#f3f6f9')
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), yv = p.getY(i)
    const t = (x + len / 2) / len
    if (t > 0.72) p.setY(i, yv + ((t - 0.72) / 0.28) ** 1.6 * 2.6)
    const c = yv < -1.4 ? navy : yv < -0.9 && t > 0.1 ? sky : wh
    col.push(c.r, c.g, c.b)
  }
  fus.setAttribute('color', new THREE.Float32BufferAttribute(col, 3))
  fus.computeVertexNormals()
  plane.add(mesh(fus, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.3, metalness: 0.3 }), 'Fuselage'))
  // cockpit windows
  const cw = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.55, 3.4), paint('#1b2230', 0.1, 0.7))
  cw.position.set(-len / 2 + 5.2, 1.65, 0); cw.rotation.z = -0.35
  plane.add(cw)
  // swept wing (planform extruded, thin)
  function wing(span, root, tip, sweep, thick) {
    const s = new THREE.Shape()
    s.moveTo(0, 0); s.lineTo(sweep, span); s.lineTo(sweep + tip, span); s.lineTo(root, 0); s.lineTo(0, 0)
    const g = new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: true, bevelThickness: thick * 0.4, bevelSize: thick * 0.5, bevelSegments: 3 })
    g.rotateX(Math.PI / 2) // planform into XZ
    return g
  }
  const wingM = paint('#e8edf2', 0.35, 0.35)
  for (const s of [-1, 1]) {
    const w = wing(30, 13, 3.6, 16, 0.55)
    if (s < 0) w.scale(1, 1, -1)
    w.rotateX(s * 0.08)
    w.translate(-8, -1.6, s * 2.4)
    plane.add(mesh(w, wingM, 'Wing'))
    const hs = wing(11, 6, 2.2, 6, 0.3)
    if (s < 0) hs.scale(1, 1, -1)
    hs.translate(len / 2 - 11, 1.6, s * 0.6)
    plane.add(mesh(hs, wingM, 'Stabilizer'))
    // engines
    for (const k of [0.33, 0.66]) {
      const z = s * (2.4 + 30 * k)
      const x = -8 + 16 * k + 1.5
      const nac = new THREE.LatheGeometry([new THREE.Vector2(1.15, 0), new THREE.Vector2(1.3, 0.6), new THREE.Vector2(1.3, 3.6), new THREE.Vector2(0.9, 5.2), new THREE.Vector2(0.5, 5.6)], 24).rotateZ(-Math.PI / 2)
      plane.add(mesh(nac.translate(x - 4, -3.1 - 0.08 * Math.abs(z) * 0.3, z), paint('#dfe5eb', 0.3, 0.5), 'Engine'))
      plane.add(mesh(new THREE.CircleGeometry(1.1, 24).rotateY(-Math.PI / 2).translate(x - 4 + 0.05, -3.1 - 0.08 * Math.abs(z) * 0.3, z), paint('#2a2f3a', 0.6, 0.6)))
      plane.add(mesh(box(3.5, 1.4, 0.35, x - 1, -2.2, z), wingM))
    }
  }
  // vertical fin with livery
  const fin = new THREE.Shape(); fin.moveTo(0, 0); fin.lineTo(8, 12); fin.lineTo(11.5, 12); fin.lineTo(11, 0)
  const finG = new THREE.ExtrudeGeometry(fin, { depth: 0.5, bevelEnabled: true, bevelThickness: 0.2, bevelSize: 0.25, bevelSegments: 2 }).translate(len / 2 - 13, 2.6, -0.25)
  plane.add(mesh(finG, paint(C.sky, 0.35, 0.3), 'Fin'))
  const fl = new THREE.MeshStandardMaterial({ map: canvasTex(512, 160, (g, w, h) => { const lw = 470; g.drawImage(LOGO_W, (w - lw) / 2, (h - lw * LOGO_W.height / LOGO_W.width) / 2, lw, lw * LOGO_W.height / LOGO_W.width) }), transparent: true, polygonOffset: true, polygonOffsetFactor: -2 })
  for (const s of [-1, 1]) {
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(7.5, 2.4), fl)
    pl.position.set(len / 2 - 5.4, 8.6, s * 0.5); pl.rotation.set(0, s < 0 ? Math.PI : 0, s < 0 ? -0.55 : 0.55)
    plane.add(pl)
  }
  const nameT = canvasTex(1024, 160, (g, w) => { g.fillStyle = '#343a7e'; g.font = 'bold 120px Arial'; g.textAlign = 'center'; g.fillText('SHIPAL CARGO', w / 2, 125) })
  const nm = new THREE.MeshStandardMaterial({ map: nameT, transparent: true, polygonOffset: true, polygonOffsetFactor: -2 })
  for (const s of [-1, 1]) {
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(18, 2.8), nm)
    pl.position.set(-12, 0.9, s * 3.23); if (s < 0) pl.rotation.y = Math.PI
    plane.add(pl)
  }
  plane.scale.setScalar(0.07)
  return plane
}

/* ---------- tractor + container trailer ---------- */
function wheel(x, z, r = 0.52) {
  const tire = new THREE.CylinderGeometry(r, r, 0.32, 28).rotateX(Math.PI / 2).translate(x, r, z)
  const rim = new THREE.CylinderGeometry(r * 0.55, r * 0.55, 0.34, 18).rotateX(Math.PI / 2).translate(x, r, z)
  return [tire, rim]
}
function buildTruck() {
  const truck = group('Truck')
  const cabM = paint(C.navy, 0.3, 0.45)
  const chrome = paint('#d6dbe0', 0.15, 0.95)
  const tires = [], rims = []
  // chassis
  truck.add(mesh(mergeGeometries([box(7.2, 0.3, 0.9, 1.2, 0.95, 0), box(13, 0.35, 0.9, 10.5, 1.25, 0), box(13, 0.12, 2.4, 10.5, 1.45, 0)]), paint('#22252b', 0.7, 0.4), 'Chassis'))
  // cab (conventional, rounded)
  const cab = new RoundedBoxGeometry(2.6, 2.8, 2.5, 4, 0.22).translate(-0.4, 2.65, 0)
  const sleeper = new RoundedBoxGeometry(1.6, 3.0, 2.5, 4, 0.2).translate(1.4, 2.75, 0)
  const hood = new RoundedBoxGeometry(2.4, 1.4, 2.2, 4, 0.3).translate(-2.6, 1.95, 0)
  truck.add(mesh(mergeGeometries([cab, sleeper, hood]), cabM, 'Cab'))
  truck.add(mesh(box(0.1, 1.0, 2.3, -1.72, 3.35, 0).rotateZ(0), paint('#1b2230', 0.08, 0.6), 'Windshield'))
  truck.add(mesh(box(1.4, 0.7, 0.05, -0.5, 3.3, 1.26), paint('#1b2230', 0.08, 0.6)), mesh(box(1.4, 0.7, 0.05, -0.5, 3.3, -1.26), paint('#1b2230', 0.08, 0.6)))
  truck.add(mesh(mergeGeometries([box(0.12, 1.0, 1.8, -3.82, 1.9, 0), box(0.4, 0.35, 2.5, -3.9, 1.0, 0)]), chrome, 'Grille'))
  truck.add(mesh(mergeGeometries([box(0.2, 0.25, 0.5, -3.9, 1.55, 0.95), box(0.2, 0.25, 0.5, -3.9, 1.55, -0.95)]), paint('#fff6d8', 0.2, 0, { emissive: '#fff2c0', emissiveIntensity: 0.6 }), 'Lights'))
  truck.add(mesh(mergeGeometries([new THREE.CylinderGeometry(0.09, 0.09, 3, 10).translate(0.55, 3.6, 1.3), new THREE.CylinderGeometry(0.09, 0.09, 3, 10).translate(0.55, 3.6, -1.3), new THREE.CylinderGeometry(0.32, 0.32, 1.3, 16).rotateZ(Math.PI / 2).translate(1.4, 1.0, 1.15)]), chrome, 'Stacks'))
  truck.add(mesh(mergeGeometries([box(0.08, 0.5, 0.3, -1.2, 3.2, 1.55), box(0.08, 0.5, 0.3, -1.2, 3.2, -1.55)]), paint('#22252b', 0.5, 0.4), 'Mirrors'))
  // wheels: steer axle, 2 drive axles, 3 trailer axles
  for (const x of [-2.6, 2.4, 3.8, 13.6, 15.0, 16.4]) for (const s of [-1, 1]) {
    const [t, r] = wheel(x, s * 1.05)
    tires.push(t); rims.push(r)
    if (x > 0) { const [t2, r2] = wheel(x, s * 0.7); tires.push(t2); rims.push(r2) }
  }
  truck.add(mesh(mergeGeometries(tires), paint('#15171b', 0.85, 0), 'Tires'), mesh(mergeGeometries(rims), chrome, 'Rims'))
  // container on the trailer
  const ctr = buildContainer({ color: C.sky, name: 'TruckContainer' })
  ctr.position.set(10.5, 1.52, 0)
  truck.add(ctr)
  truck.scale.setScalar(0.16)
  return truck
}

/* ---------- warehouse rack with pallets ---------- */
function buildRack() {
  const rack = group('WarehouseRack')
  const up = [], beams = [], pallets = [], boxes = [], tape = []
  const bays = 2, levels = 3, bw = 2.8, lh = 1.75, dep = 1.1
  for (let b = 0; b <= bays; b++) for (const z of [-dep / 2, dep / 2]) up.push(box(0.09, levels * lh + 0.4, 0.07, b * bw - bw, (levels * lh + 0.4) / 2, z))
  for (let b = 0; b < bays; b++) for (let l = 0; l < levels; l++) for (const z of [-dep / 2, dep / 2]) beams.push(box(bw, 0.12, 0.05, b * bw - bw / 2, l * lh + 0.25, z))
  const r = rng(7)
  for (let b = 0; b < bays; b++) for (let l = 0; l < levels; l++) for (const k of [-0.62, 0.62]) {
    const x = b * bw - bw / 2 + k
    const y = l * lh + 0.31
    // pallet
    for (let i = 0; i < 5; i++) pallets.push(box(1.2, 0.025, 0.1, x, y + 0.13, -0.4 + i * 0.2))
    for (const zz of [-0.45, 0, 0.45]) pallets.push(box(1.2, 0.1, 0.1, x, y + 0.06, zz))
    // cartons
    const n = 1 + Math.floor(r() * 2)
    for (let s = 0; s < n; s++) for (const dx of [-0.28, 0.28]) for (const dz of [-0.25, 0.25]) {
      const h = 0.42
      boxes.push(box(0.54, h, 0.48, x + dx, y + 0.15 + h / 2 + s * h, dz))
      tape.push(box(0.1, 0.005, 0.49, x + dx, y + 0.15 + h + s * h, dz))
    }
  }
  rack.add(mesh(mergeGeometries(up), paint(C.navy, 0.5, 0.5), 'Uprights'))
  rack.add(mesh(mergeGeometries(beams), paint(C.sky, 0.45, 0.4), 'Beams'))
  rack.add(mesh(mergeGeometries(pallets), paint('#b58d5e', 0.9, 0), 'Pallets'))
  rack.add(mesh(mergeGeometries(boxes), paint('#c9a274', 0.85, 0), 'Cartons'))
  rack.add(mesh(mergeGeometries(tape), paint('#e7d4b0', 0.6, 0), 'Tape'))
  rack.scale.setScalar(0.55)
  return rack
}

/* ---------- export ---------- */
async function exportGLB(obj) {
  const scene = new THREE.Scene()
  scene.add(obj)
  const ex = new GLTFExporter()
  const buf = await ex.parseAsync(scene, { binary: true, onlyVisible: true, maxTextureSize: 1024 })
  let s = ''
  const bytes = new Uint8Array(buf)
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000))
  return btoa(s)
}

async function main() {
  LOGO_W = await loadImg(logoWhiteUrl)
  LOGO = await loadImg(logoUrl)
  const out = {}
  out['container-sky'] = await exportGLB(buildContainer({ color: C.sky, name: 'ContainerSky' }))
  out['container-navy'] = await exportGLB(buildContainer({ color: C.navy, name: 'ContainerNavy' }))
  out['container-white'] = await exportGLB(buildContainer({ color: C.white, name: 'ContainerWhite' }))
  out['ship'] = await exportGLB(buildShip())
  out['plane'] = await exportGLB(buildPlane())
  out['truck'] = await exportGLB(buildTruck())
  out['rack'] = await exportGLB(buildRack())
  window.__models = out
  document.title = 'done'
}
main().catch((e) => { document.title = 'error: ' + e.message; console.error(e) })

// Live preview when opened with ?view=ship etc.
export { buildContainer, buildShip, buildPlane, buildTruck, buildRack }
