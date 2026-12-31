import { useEffect, useMemo, useRef, useState } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import type { Group, ShaderMaterial } from "three"
import type { GlobeRotation } from "./motion"
import {
  anchors,
  arcPoint,
  landPoints,
  pitch,
  radius,
  routes,
  yaw,
} from "./earth"
import * as shaders from "./shaders"

type SceneProps = {
  playing: boolean
  light: boolean
  rotation: GlobeRotation
  onReady: () => void
  onFailure: () => void
}

// Batch every connection into one indexed mesh. No geometry changes per frame.
function buildConnections() {
  const positions: number[] = []
  const tangents: number[] = []
  const info: number[] = []
  const indices: number[] = []
  const steps = 64
  routes.forEach(([from, to], index) => {
    const a = anchors[from]
    const b = anchors[to]
    const phase = (index * 0.618) % 1
    for (let i = 0; i <= steps; i++) {
      const t = i / steps
      const p = arcPoint(a, b, t)
      const prev = arcPoint(a, b, t - 1 / steps)
      const next = arcPoint(a, b, t + 1 / steps)
      const k = positions.length / 3
      for (const side of [-1, 1]) {
        positions.push(...p)
        tangents.push(next[0] - prev[0], next[1] - prev[1], next[2] - prev[2])
        info.push(side, t, phase)
      }
      if (i < steps) indices.push(k, k + 2, k + 1, k + 2, k + 3, k + 1)
    }
  })
  return {
    positions: new Float32Array(positions),
    tangents: new Float32Array(tangents),
    info: new Float32Array(info),
    indices: new Uint16Array(indices),
  }
}

const arcs = buildConnections()
const nodes = new Float32Array(anchors.flat())

function World({ playing, light, rotation, onReady, onFailure }: SceneProps) {
  const group = useRef<Group>(null)
  const paths = useRef<ShaderMaterial>(null)
  const markers = useRef<ShaderMaterial>(null)
  const invalidate = useThree((state) => state.invalidate)
  const gl = useThree((state) => state.gl)
  const width = useThree((state) => state.size.width)
  const dpr = useThree((state) => state.viewport.dpr)
  const [lowQuality, setLowQuality] = useState(
    () => navigator.hardwareConcurrency <= 4,
  )
  const rows = lowQuality ? 126 : width < 490 ? 166 : 244
  const particles = useMemo(() => landPoints(rows), [rows])
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uLight: { value: light ? 1 : 0 },
      uDot: { value: (Math.PI * width * radius * dpr * 0.61) / rows },
      uDpr: { value: dpr * Math.min(1, width / 460) },
    }),
    [width, dpr, rows, light],
  )
  const motion = useRef({
    time: 0,
    frames: 0,
    elapsed: 0,
    ready: false,
  })

  useEffect(() => {
    const disconnect = rotation.connect(invalidate)
    const canvas = gl.domElement
    canvas.addEventListener("webglcontextlost", onFailure)
    return () => {
      disconnect()
      canvas.removeEventListener("webglcontextlost", onFailure)
    }
  }, [gl, onFailure, rotation, invalidate])

  useFrame((_, delta) => {
    const state = motion.current
    if (!state.ready) {
      state.ready = true
      onReady()
    }
    const dt = Math.min(0.065, delta)
    if (playing) state.time += dt
    paths.current!.uniforms.uTime.value = state.time
    markers.current!.uniforms.uTime.value = state.time
    group.current!.rotation.y += rotation.advance(
      performance.now(),
      dt,
      playing,
    )
    if (!playing) return

    if (!lowQuality && delta < 0.2) {
      state.frames++
      state.elapsed += delta
      if (state.elapsed > 2) {
        if (state.frames / state.elapsed < 28) setLowQuality(true)
        state.frames = state.elapsed = 0
      }
    }
  })

  return (
    <group scale={width * radius} rotation={[pitch, 0, 0]}>
      <group ref={group} rotation-y={yaw}>
        <mesh>
          <sphereGeometry args={[1, 128, 80]} />
          <shaderMaterial
            vertexShader={shaders.surfaceVertex}
            fragmentShader={shaders.oceanFragment}
          />
        </mesh>
        <points renderOrder={1}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[particles, 3]}
            />
          </bufferGeometry>
          <shaderMaterial
            transparent
            depthWrite={false}
            uniforms={uniforms}
            vertexShader={shaders.landVertex}
            fragmentShader={shaders.landFragment}
          />
        </points>
        <mesh renderOrder={2}>
          <bufferGeometry>
            <bufferAttribute attach="index" args={[arcs.indices, 1]} />
            <bufferAttribute
              attach="attributes-position"
              args={[arcs.positions, 3]}
            />
            <bufferAttribute
              attach="attributes-tangentDir"
              args={[arcs.tangents, 3]}
            />
            <bufferAttribute
              attach="attributes-pathInfo"
              args={[arcs.info, 3]}
            />
          </bufferGeometry>
          <shaderMaterial
            ref={paths}
            transparent
            depthWrite={false}
            uniforms={uniforms}
            vertexShader={shaders.pathVertex}
            fragmentShader={shaders.pathFragment}
          />
        </mesh>
        <points renderOrder={3}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[nodes, 3]} />
          </bufferGeometry>
          <shaderMaterial
            ref={markers}
            transparent
            depthWrite={false}
            uniforms={uniforms}
            vertexShader={shaders.anchorVertex}
            fragmentShader={shaders.anchorFragment}
          />
        </points>
      </group>
    </group>
  )
}

export default function GlobeScene(props: SceneProps) {
  return (
    <Canvas
      flat
      orthographic
      camera={{ position: [0, 0, 1000], zoom: 1, near: 1, far: 2000 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      dpr={[1, 1.65]}
      frameloop={props.playing ? "always" : "demand"}
      resize={{ scroll: false, offsetSize: true }}
    >
      <World {...props} />
    </Canvas>
  )
}
