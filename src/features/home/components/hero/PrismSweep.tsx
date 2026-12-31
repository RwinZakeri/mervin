import { springValue } from "motion"
import { useEffect, useRef, type RefObject } from "react"
import styles from "./hero.module.css"

type PrismSweepProps = { container: RefObject<HTMLDivElement | null> }

export function PrismSweep({ container }: PrismSweepProps) {
  const prism = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const layer = prism.current
    const opening = container.current
    if (!layer || !opening) return

    const interactive = window.matchMedia(
      "(min-width: 961px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    )
    const angle = springValue<number>(0, { stiffness: 110, damping: 21 })
    angle.on("change", (degrees) => {
      layer.style.rotate = `${degrees}deg`
    })

    function follow(event: PointerEvent) {
      if (event.pointerType !== "mouse") return
      const x = event.clientX / window.innerWidth - 0.5
      const y = event.clientY / window.innerHeight - 0.5
      angle.set((x - y) * 3.6)
    }
    const reset = () => angle.set(0)
    const stop = () => {
      opening.removeEventListener("pointermove", follow)
      opening.removeEventListener("pointerleave", reset)
      angle.jump(0)
    }
    const sync = () => {
      if (interactive.matches) {
        opening.addEventListener("pointermove", follow)
        opening.addEventListener("pointerleave", reset)
      } else {
        stop()
      }
    }
    sync()
    interactive.addEventListener("change", sync)
    return () => {
      interactive.removeEventListener("change", sync)
      stop()
      angle.destroy()
    }
  }, [container])

  return (
    <div className={styles.prism} aria-hidden="true">
      <div className={styles.bands} ref={prism} />
    </div>
  )
}
