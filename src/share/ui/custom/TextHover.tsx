"use client"

import type { HTMLAttributes, PointerEvent } from "react"
import styles from "./effects.module.css"

type TextHoverProps = HTMLAttributes<HTMLElement> & {
  as: "h1" | "h2" | "div"
  group?: boolean
}

// A group can contain individually colored or transformed words, even when
// pointer events pass through the text to the draggable globe below.
function highlight({
  currentTarget,
  clientX,
  clientY,
  pointerType,
}: PointerEvent<HTMLElement>) {
  if (
    pointerType !== "mouse" ||
    !matchMedia("(prefers-reduced-motion: no-preference)").matches
  )
    return
  const parts = currentTarget.hasAttribute("data-ink")
    ? [currentTarget]
    : Array.from(currentTarget.querySelectorAll<HTMLElement>("[data-ink]"))
  const boxes = parts.map((part) => part.getBoundingClientRect())
  parts.forEach((part, i) => {
    const { left, top, right, bottom, height } = boxes[i]
    if (
      clientX < left - height ||
      clientX > right + height ||
      clientY < top - height ||
      clientY > bottom + height
    ) {
      part.style.removeProperty("--spot")
      return
    }
    part.style.setProperty("--spot", `${clientX - left}px ${clientY - top}px`)
  })
}

export function TextHover({
  as: Tag,
  group,
  className = "",
  ...props
}: TextHoverProps) {
  return (
    <Tag
      {...props}
      className={`${styles.hover} ${className}`}
      data-ink={group ? undefined : ""}
      onPointerMove={highlight}
      onPointerLeave={({ currentTarget }) => {
        currentTarget.style.removeProperty("--spot")
        currentTarget
          .querySelectorAll<HTMLElement>("[data-ink]")
          .forEach((part) => part.style.removeProperty("--spot"))
      }}
    />
  )
}
