import { GlobeStory } from "./GlobeStory"
import {
  anchors,
  arcPoint,
  landPoints,
  pitch,
  radius,
  routes,
  yaw,
} from "./earth"

// Project the initial camera on the server. The same artwork remains available
// without JavaScript, on context loss and when motion is disabled.
function project(x: number, y: number, z: number) {
  const dx = Math.cos(yaw) * x + Math.sin(yaw) * z
  const depth = -Math.sin(yaw) * x + Math.cos(yaw) * z
  const dy = Math.cos(pitch) * y - Math.sin(pitch) * depth
  if (Math.sin(pitch) * y + Math.cos(pitch) * depth < 0) return null
  return [Math.round(dx * 200), Math.round(-dy * 200)]
}

function posterLand() {
  const points = landPoints(108)
  let dots = ""
  for (let i = 0; i < points.length; i += 3) {
    const p = project(points[i], points[i + 1], points[i + 2])
    if (p) dots += "M" + p.join(" ") + "h0"
  }
  return dots
}

const dots = posterLand()
const extent = 100 / radius

export function Globe() {
  return (
    <GlobeStory>
      <svg
        viewBox={[-extent, -extent, extent * 2, extent * 2].join(" ")}
        width="100%"
        height="100%"
        fill="none"
      >
        <defs>
          <radialGradient id="earth-ocean" cx=".36" cy=".22" r=".8">
            <stop stopColor="#143469" />
            <stop offset="1" stopColor="#020617" />
          </radialGradient>
          <linearGradient id="earth-dots" x2=".5" y2="1">
            <stop stopColor="#b4d9ff" />
            <stop offset=".62" stopColor="#518cff" />
            <stop offset="1" stopColor="#1c459a" />
          </linearGradient>
        </defs>
        <circle r="200" fill="url(#earth-ocean)" stroke="#4374de" />
        <path
          d={dots}
          stroke="url(#earth-dots)"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        {routes.map(([from, to]) => {
          const a = anchors[from]
          const b = anchors[to]
          const start = project(...a)
          const end = project(...b)
          if (!start || !end) return null
          const path = Array.from({ length: 33 }, (_, i) =>
            project(...arcPoint(a, b, i / 32)),
          ).join(" ")
          return (
            <polyline
              key={from + "-" + to}
              points={path}
              stroke="#78acff"
              strokeWidth="1.35"
            />
          )
        })}
        {anchors.map((anchor, i) => {
          const p = project(...anchor)
          return (
            p && (
              <circle
                key={i}
                cx={p[0]}
                cy={p[1]}
                r="3.3"
                fill="white"
                stroke="#548cff"
                strokeWidth="2"
              />
            )
          )
        })}
      </svg>
    </GlobeStory>
  )
}
