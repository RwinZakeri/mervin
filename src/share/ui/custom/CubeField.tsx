"use client"

import { memo, useEffect, useId, useRef } from "react"
import styles from "./cube-field.module.css"

function tiles(columns: number) {
  return Array.from({ length: columns * 11 }, (_, i) => {
    const row = Math.floor(i / columns)
    return { x: (i % columns) * 64 + (row % 2) * 32, y: row * 54 }
  })
}

const compactTiles = tiles(10)
const wideTiles = tiles(19)

// Reuse one isometric shape. Only tiles near the wave animate, then settle.
export const CubeField = memo(function CubeField({
  wide = false,
}: {
  wide?: boolean
}) {
  const id = useId()
  const grid = useRef<SVGSVGElement>(null)
  const cells = wide ? wideTiles : compactTiles

  useEffect(() => {
    const svg = grid.current!
    const section = svg.parentElement!
    const motion = matchMedia("(prefers-reduced-motion: no-preference)")
    const cubes = svg.querySelectorAll("use")
    let last: DOMPoint | undefined

    function ripple(x: number, y: number, radius: number) {
      cells.forEach((cell, i) => {
        const distance = Math.hypot(cell.x - x, cell.y - y)
        if (distance >= radius) return
        const tile = cubes[i]
        if (tile.getAnimations().length) return
        const amount = 1 - distance / radius
        tile.animate(
          [
            { transform: "translateY(0)", color: "var(--tile)" },
            {
              offset: 0.36,
              transform: `translateY(${-16 * amount}px)`,
              color: `color-mix(in srgb, var(--crest) ${amount * 100}%, var(--tile))`,
            },
            { transform: "translateY(0)", color: "var(--tile)" },
          ],
          { duration: 830, delay: distance * 1.3, easing: "ease-in-out" },
        )
      })
    }

    function follow(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !motion.matches) return
      const matrix = svg.getScreenCTM()
      if (!matrix) return
      const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(
        matrix.inverse(),
      )
      if (last && Math.hypot(p.x - last.x, p.y - last.y) < 40) return
      last = p
      ripple(p.x, p.y, 170)
    }

    function reset() {
      last = undefined
      svg
        .getAnimations({ subtree: true })
        .forEach((animation) => animation.cancel())
    }
    const entry = new IntersectionObserver(
      ([event]) => {
        if (!event.isIntersecting) return
        entry.disconnect()
        if (motion.matches)
          ripple(svg.viewBox.baseVal.width / 2, 240, wide ? 610 : 380)
      },
      { threshold: 0.35 },
    )
    entry.observe(svg)
    section.addEventListener("pointermove", follow)
    motion.addEventListener("change", reset)
    return () => {
      entry.disconnect()
      section.removeEventListener("pointermove", follow)
      motion.removeEventListener("change", reset)
      reset()
    }
  }, [cells, wide])

  return (
    <svg
      ref={grid}
      viewBox={wide ? "0 0 1152 540" : "0 0 576 540"}
      preserveAspectRatio="xMidYMid slice"
      className={styles.field}
      aria-hidden="true"
      data-cubes=""
    >
      <defs>
        <g id={id} fill="currentColor" strokeLinejoin="round">
          <path d="M0 -35 31 -18 0 0 -31 -18Z" fillOpacity=".44" />
          <path d="M-31 -18 0 0V35L-31 17Z" fillOpacity=".08" />
          <path d="M31 -18 0 0V35L31 17Z" fillOpacity=".22" />
          <path
            d="M0 -35 31 -18V17L0 35 -31 17V-18ZM-31 -18 0 0 31 -18M0 0V35"
            stroke="currentColor"
            strokeWidth=".9"
            fill="none"
          />
        </g>
      </defs>
      {cells.map(({ x, y }, i) => (
        <use key={i} href={`#${id}`} x={x} y={y} />
      ))}
    </svg>
  )
})
