import { type RefObject } from "react"
import { useGSAP } from "@gsap/react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { storyFrame, type GlobeRotation } from "./motion"

export function useGlobeScroll(
  section: RefObject<HTMLElement | null>,
  rotation: GlobeRotation,
  failed: boolean,
) {
  useGSAP(
    () => {
      if (failed || !window.WebGL2RenderingContext) return
      gsap.registerPlugin(ScrollTrigger)
      const root = section.current!
      const stage = root.firstElementChild as HTMLElement
      const media = gsap.matchMedia()
      media.add("(prefers-reduced-motion: no-preference)", () => {
        root.dataset.story = "true"
        let width = stage.clientWidth
        let height = stage.clientHeight
        let canvasSize = 0

        // Keep the canvas backing store fixed as the camera moves. Recalculate
        // layout only on refresh, not on each scroll tick.
        function measure() {
          width = stage.clientWidth
          height = stage.clientHeight
          canvasSize = Math.min(width * 1.12, height, 960)
          stage.style.setProperty("--canvas", canvasSize + "px")
        }
        function paint(progress: number) {
          const frame = storyFrame(progress, width, height)
          const style = stage.style
          style.setProperty("--earth-x", frame.x + "px")
          style.setProperty("--earth-y", frame.y + "px")
          style.setProperty("--earth-scale", String(frame.size / canvasSize))
          style.setProperty("--earth-alpha", String(frame.opacity))
          style.setProperty("--closing-y", frame.endTitleY + "px")
          style.setProperty("--intro", String(frame.intro))
          style.setProperty("--question", String(frame.question))
          style.setProperty("--closing", String(frame.closing))
        }

        measure()
        const story = ScrollTrigger.create({
          trigger: root,
          start: "top top",
          end: () => "+=" + (root.clientHeight - stage.clientHeight),
          onRefresh(self) {
            measure()
            paint(self.progress)
          },
          onUpdate: (self) => paint(self.progress),
        })
        paint(story.progress)
        gsap.from(stage.querySelectorAll("h2 [data-word]"), {
          opacity: 0,
          yPercent: 30,
          duration: 0.72,
          stagger: 0.065,
          ease: "power3.out",
          scrollTrigger: { trigger: root, start: "top 80%", once: true },
        })
        ScrollTrigger.create({
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (trigger) => {
            if (!trigger.isActive) return
            rotation.scroll(trigger.getVelocity(), performance.now())
          },
        })
        return () => {
          delete root.dataset.story
          stage.removeAttribute("style")
        }
      })
      return () => media.revert()
    },
    { scope: section, dependencies: [failed], revertOnUpdate: true },
  )
}
