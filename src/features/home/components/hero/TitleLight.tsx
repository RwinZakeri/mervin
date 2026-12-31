import { useEffect, useRef } from "react"
import styles from "./hero.module.css"

// The original HTML is always readable. Only the moving light is rasterized.
export function TitleLight() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const baseline = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const surface = canvas.current!
    const marker = baseline.current!
    const motion = matchMedia("(prefers-reduced-motion: no-preference)")
    if (!motion.matches) return

    let frame = 0
    function play() {
      const ctx = surface.getContext("2d")
      if (!ctx || !motion.matches || document.hidden) return
      const { width, height, left, top } = surface.getBoundingClientRect()
      if (!width || !height || top + height <= 0 || top >= innerHeight) return
      const dpr = Math.min(devicePixelRatio, 2)
      surface.width = Math.round(width * dpr)
      surface.height = Math.round(height * dpr)
      ctx.scale(dpr, dpr)
      const style = getComputedStyle(surface)
      ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
      ctx.direction = "rtl"
      ctx.textAlign = "right"
      const y = marker.getBoundingClientRect().top - top
      const words = Array.from(
        surface.parentElement!.querySelectorAll("[data-ink]"),
        (word) => ({
          text: word.textContent || "",
          right: word.getBoundingClientRect().right - left,
        }),
      )

      const start = performance.now()
      const draw = (now: number) => {
        const t = Math.max(0, (now - start) / 1750)
        ctx.clearRect(0, 0, width, height)
        if (t >= 1) return
        const x = width * (1.4 - 1.8 * t)
        const beam = ctx.createLinearGradient(
          x - width * 0.4,
          0,
          x + width * 0.4,
          0,
        )
        beam.addColorStop(0, "#3967ff00")
        beam.addColorStop(0.35, "#3573ff")
        beam.addColorStop(0.52, style.color)
        beam.addColorStop(0.7, "#5582ff")
        beam.addColorStop(1, "#3967ff00")

        ctx.globalCompositeOperation = "source-over"
        ctx.fillStyle = beam
        words.forEach(({ text, right }) => ctx.fillText(text, right, y))
        ctx.globalCompositeOperation = "source-atop"
        ctx.strokeStyle = "#ffffffaa"
        ctx.lineWidth = height / 30
        ctx.beginPath()
        for (let i = -2; i < 12; i++) {
          const row = (i * height) / 10
          const bend = Math.sin(t * Math.PI * 3 + i * 0.23) * height * 0.6
          ctx.moveTo(0, row)
          ctx.bezierCurveTo(
            width * 0.35,
            row + bend,
            width * 0.65,
            row - bend,
            width,
            row,
          )
        }
        ctx.stroke()
        frame = requestAnimationFrame(draw)
      }
      frame = requestAnimationFrame(draw)
    }

    // Follow the existing word reveal and selection frame.
    const delay = window.setTimeout(play, 1500)
    function stop() {
      clearTimeout(delay)
      cancelAnimationFrame(frame)
      surface.width = 0
    }
    motion.addEventListener("change", stop)
    window.addEventListener("resize", stop)
    return () => {
      motion.removeEventListener("change", stop)
      window.removeEventListener("resize", stop)
      stop()
    }
  }, [])

  return (
    <>
      <span className={styles.baseline} ref={baseline} aria-hidden="true" />
      <canvas className={styles.titleLight} ref={canvas} aria-hidden="true" />
    </>
  )
}
