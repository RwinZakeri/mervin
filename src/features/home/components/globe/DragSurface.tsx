import { useRef, type PointerEvent } from "react"
import { dragAngle, type GlobeRotation } from "./motion"
import styles from "./globe.module.css"

export function DragSurface({ rotation }: { rotation: GlobeRotation }) {
  const pointer = useRef({ id: -1, x: 0, time: 0, diameter: 1, active: false })

  function start(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return
    const area = event.currentTarget
    area.setPointerCapture(event.pointerId)
    // Wait for horizontal intent on touch, so a vertical swipe stays native.
    const active = event.pointerType !== "touch"
    pointer.current = {
      id: event.pointerId,
      x: event.clientX,
      time: event.timeStamp,
      diameter: area.getBoundingClientRect().width,
      active,
    }
    if (active) rotation.start()
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    const last = pointer.current
    if (event.pointerId !== last.id) return
    const dx = event.clientX - last.x
    if (!last.active) {
      if (Math.abs(dx) < 8) return
      last.active = true
      rotation.start()
    }
    rotation.turn(
      dragAngle(dx, last.diameter),
      Math.max(0.008, (event.timeStamp - last.time) / 1000),
    )
    last.x = event.clientX
    last.time = event.timeStamp
  }

  function release(event: PointerEvent<HTMLDivElement>) {
    const last = pointer.current
    if (event.pointerId !== last.id) return
    last.id = -1
    if (last.active)
      rotation.release(
        performance.now(),
        event.type === "pointerup" && event.timeStamp - last.time <= 85,
      )
  }

  return (
    <div
      className={styles.drag}
      role="group"
      tabIndex={0}
      aria-label="چرخاندن کرهٔ زمین با کشیدن افقی یا کلیدهای چپ و راست"
      aria-keyshortcuts="ArrowLeft ArrowRight"
      onPointerDown={start}
      onPointerMove={move}
      onPointerUp={release}
      onPointerCancel={release}
      onLostPointerCapture={release}
      onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
        event.preventDefault()
        rotation.turn(event.key === "ArrowLeft" ? -0.25 : 0.25)
        rotation.release(performance.now(), false)
      }}
    />
  )
}
