export type ScrollImpulse = { speed: number; at: number }

// Radians per second. Scrolling in either direction adds a short burst to
// the same rotation, with frame-rate independent acceleration and damping.
export const idleSpeed = 0.075

export function rotationSpeed(
  current: number,
  impulse: ScrollImpulse,
  now: number,
  dt: number,
) {
  const boost = Math.min(1.55, Math.abs(impulse.speed) / 1250)
  const target = idleSpeed + boost * Math.exp(-(now - impulse.at) / 360)
  return current + (target - current) * (1 - Math.exp(-10 * dt))
}

export function dragAngle(distance: number, diameter: number) {
  return (Math.PI * distance) / Math.max(diameter, 1)
}

// Pointer events and the R3F frame loop run at different rates. Accumulate
// manual input between frames, including while auto-rotation is paused.
export class GlobeRotation {
  private impulse: ScrollImpulse = { speed: 0, at: 0 }
  private speed = idleSpeed
  private pending = 0
  private dragging = false
  private velocity = 0
  private released = -Infinity
  private invalidate?: () => void

  connect(invalidate: () => void) {
    this.invalidate = invalidate
    return () => {
      this.invalidate = undefined
      this.dragging = false
    }
  }

  scroll(speed: number, at: number) {
    this.impulse = { speed, at }
  }

  start() {
    this.dragging = true
    this.velocity = 0
  }

  turn(angle: number, seconds?: number) {
    this.pending += angle
    this.velocity = seconds ? Math.max(-3, Math.min(3, angle / seconds)) : 0
    this.invalidate?.()
  }

  release(now: number, coast: boolean) {
    this.dragging = false
    if (!coast) this.velocity = 0
    this.released = now
  }

  advance(now: number, dt: number, playing: boolean) {
    const delta = this.pending
    this.pending = 0
    if (!playing || this.dragging) return delta
    this.speed = rotationSpeed(this.speed, this.impulse, now, dt)
    const weight = Math.exp(-Math.max(0, now - this.released) / 380)
    return delta + (this.speed + (this.velocity - this.speed) * weight) * dt
  }
}

function ease(progress: number, start: number, end: number) {
  const t = Math.max(0, Math.min(1, (progress - start) / (end - start)))
  return t * t * (3 - 2 * t)
}

// Coordinates are relative to one sticky viewport. The last frame leaves
// room for the outermost arc as the stage scrolls away with the page.
export function storyFrame(progress: number, width: number, height: number) {
  const stacked = width <= 760 && height > width * 0.85
  const focus = ease(progress, 0.055, 0.39)
  const settle = ease(progress, 0.56, 0.91)
  const center = width / 2
  const initialSize = stacked
    ? Math.min(width * 0.89, height * 0.59)
    : Math.min(width * 0.49, height * 0.83, 780)
  const finalSize = Math.min(width * 0.88, height * 0.57, 660)
  const zoomSize = Math.min(height * 1.29, width * (stacked ? 1.62 : 1.12))
  const initialX = stacked ? center : center - Math.min(width * 0.218, 332)
  const initialY = stacked ? height * 0.61 : height / 2
  const finalY = height - finalSize * 0.55 - 8
  const spaceAbove = finalY - finalSize * 0.53
  const endTitleY = Math.max(spaceAbove * 0.56, spaceAbove - 150)
  const zoom = focus - settle
  return {
    x: initialX + (center - initialX) * focus,
    y:
      initialY +
      (height / 2 - initialY) * focus +
      (finalY - height / 2) * settle,
    size: initialSize * (1 - focus) + zoomSize * zoom + finalSize * settle,
    opacity: 1 - 0.56 * zoom,
    endTitleY,
    intro: 1 - ease(progress, 0.06, 0.25),
    question: ease(progress, 0.24, 0.38) - ease(progress, 0.56, 0.69),
    closing: ease(progress, 0.69, 0.85),
  }
}
