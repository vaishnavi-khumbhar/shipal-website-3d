// Build-time: sample land points on a lat/lon grid for the dotted globe.
import { readFileSync, writeFileSync } from 'node:fs'
import { feature } from 'topojson-client'
import { geoContains } from 'd3-geo'
const topo = JSON.parse(readFileSync(new URL('../node_modules/world-atlas/land-110m.json', import.meta.url)))
const land = feature(topo, topo.objects.land)
const pts = []
const step = 2.2
for (let lat = -58; lat <= 78; lat += step) {
  const r = Math.cos((lat * Math.PI) / 180)
  const n = Math.max(1, Math.round((360 / step) * r))
  for (let i = 0; i < n; i++) {
    const lon = -180 + (i * 360) / n
    if (geoContains(land, [lon, lat])) pts.push(+lat.toFixed(1), +lon.toFixed(1))
  }
}
writeFileSync(new URL('../src/data/landDots.json', import.meta.url), JSON.stringify(pts))
console.log('dots', pts.length / 2)
