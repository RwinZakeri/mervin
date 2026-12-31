import land from "@/src/share/ui/aceternity/globe.json"

// Natural Earth 1:110m land. One scanline per latitude, with longitude spacing
// adjusted to keep the distance between samples constant towards the poles.
const edges: number[][] = []
for (const { geometry } of land.features) {
  for (const ring of geometry.coordinates) {
    for (let i = 1; i < ring.length; i++) {
      const [x, y] = ring[i - 1]
      const [u, v] = ring[i]
      if (y !== v)
        edges.push([Math.min(y, v), Math.max(y, v), x, y, (u - x) / (v - y)])
    }
  }
}

export type Point = [number, number, number]
const rad = Math.PI / 180
// The canvas extends beyond the layout box so even high arcs fit at the limb.
export const radius = 0.362
export const pitch = 19 * rad
export const yaw = -38 * rad

function point(lat: number, lon: number): Point {
  const r = Math.cos(lat * rad)
  return [r * Math.sin(lon * rad), Math.sin(lat * rad), r * Math.cos(lon * rad)]
}

export function landPoints(rows: number) {
  const points: number[] = []
  for (let row = 0; row < rows; row++) {
    const lat = ((row + 0.5) * 180) / rows - 90
    const step = 360 / Math.round(2 * rows * Math.cos(lat * rad))
    const crossings: number[] = []
    for (const [low, high, x, y, slope] of edges) {
      if (lat >= low && lat < high) crossings.push(x + (lat - y) * slope)
    }
    crossings.sort((a, b) => a - b)
    for (let i = 1; i < crossings.length; i += 2) {
      const first = Math.ceil(crossings[i - 1] / step)
      for (let j = first; j * step < crossings[i]; j++) {
        points.push(...point(lat, j * step))
      }
    }
  }
  return new Float32Array(points)
}

// Illustrative connections only. These anchors have no business or project data.
export const anchors = [
  [48, 4],
  [31, 31],
  [9, -5],
  [-26, 27],
  [41, 58],
  [22, 78],
  [53, 98],
  [34, 117],
  [0, 111],
  [-28, 143],
  [45, 142],
  [57, -119],
  [35, -116],
  [41, -76],
  [18, -93],
  [-13, -72],
  [-24, -47],
  [61, 22],
  [6, 39],
  [61, -158],
  [-42, 171],
  [21, -157],
].map(([lat, lon]) => point(lat, lon))

export const routes = [
  [0, 1],
  [1, 5],
  [4, 0],
  [2, 0],
  [2, 3],
  [3, 18],
  [18, 5],
  [5, 8],
  [4, 7],
  [6, 10],
  [7, 9],
  [8, 9],
  [10, 8],
  [17, 6],
  [13, 0],
  [16, 2],
  [15, 16],
  [13, 16],
  [14, 15],
  [12, 13],
  [11, 14],
  [19, 11],
  [10, 19],
  [12, 21],
  [21, 20],
  [9, 20],
  [20, 15],
  [10, 21],
  [17, 13],
]

export function arcPoint(a: Point, b: Point, t: number): Point {
  // Interpolate on the sphere, then bow away from the great circle so
  // connections remain curved even when viewed straight on.
  const angle = Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2])
  const start = Math.sin((1 - t) * angle)
  const end = Math.sin(t * angle)
  const arch = 4 * t * (1 - t)
  const bend = arch * Math.min(0.16, angle * 0.17)
  const x = start * a[0] + end * b[0] + bend * (a[1] * b[2] - a[2] * b[1])
  const y = start * a[1] + end * b[1] + bend * (a[2] * b[0] - a[0] * b[2])
  const z = start * a[2] + end * b[2] + bend * (a[0] * b[1] - a[1] * b[0])
  const height = Math.min(0.33, 0.09 + 0.21 * angle)
  const scale = (1.006 + height * arch) / Math.hypot(x, y, z)
  return [x * scale, y * scale, z * scale]
}
