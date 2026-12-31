import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Pause, Play } from "lucide-react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import {
  CardBody,
  CardContainer,
  CardItem,
} from "@/src/share/ui/aceternity/3d-card"
import {
  portfolioIds,
  portfolioImage,
  type PortfolioProject,
} from "./portfolio"
import styles from "./hero.module.css"

// The outer columns and rows wrap outside the mask, even at minimum zoom.
const offsets = [0, 0.28, -0.15, 0.23, -0.22]
const rows = 6
const tracks = offsets.map(() => new Array<PortfolioProject>(rows))
// The diagonal visits each slot in five columns and six rows before wrapping.
for (let index = 0; index < tracks.length * rows; index++) {
  tracks[index % tracks.length][index % rows] =
    portfolioIds[index % portfolioIds.length]
}

// Adjacent cards share the same center spacing, with alternating heights.
function heightRatio(column: number, row: number) {
  return 1 + (row % 2 ? -1 : 1) * [0.12, 0.04, -0.08, -0.13, 0.08][column]
}

function position(distance: number, count: number, ratio = 1) {
  const wrapped = distance - count * Math.round(distance / count)
  return `${-50 + (wrapped * 105) / ratio}%`
}

function createTour(camera: HTMLElement) {
  const columns = Array.from(
    camera.querySelectorAll<HTMLElement>("[data-track]"),
  )
  const cards = columns.map((column) =>
    Array.from(column.querySelectorAll<HTMLElement>("[data-project]")),
  )
  let step = 0
  const state = { travel: 0, zoom: 1, focus: 0, read: 0 }
  function cardAt(index: number) {
    return cards[(index + tracks.length) % tracks.length][(index + rows) % rows]
  }
  function pan() {
    const from = step % tracks.length
    const to = (step + 1) % tracks.length
    const y =
      step +
      state.travel +
      gsap.utils.interpolate(offsets[from], offsets[to], state.travel)
    columns.forEach((column, i) => {
      column.style.transform = `translateX(${position(i - step - state.travel, tracks.length)})`
      cards[i].forEach((card, j) => {
        card.style.transform = `translateY(${position(j + offsets[i] - y, rows, heightRatio(i, j))})`
      })
    })
  }
  function zoom() {
    camera.style.transform = `scale(${state.zoom})`
  }
  function focus() {
    cardAt(step).style.setProperty("--focus", String(state.focus))
  }
  function read() {
    cardAt(step).style.setProperty("--read", String(state.read))
  }

  const timeline = gsap.timeline({
    paused: true,
    repeat: -1,
    onRepeat() {
      step = (step + 1) % (tracks.length * rows)
    },
  })
  timeline
    .call(() => {
      camera.dataset.started = "true"
      // The preview from two stops ago is behind the mask.
      cardAt(step - 2).style.removeProperty("--read")
      cardAt(step).dataset.active = "true"
    })
    .to(state, { focus: 1, duration: 0.3, onUpdate: focus })
    .to(
      state,
      { read: 1, duration: 3.6, ease: "sine.inOut", onUpdate: read },
      "+=0.55",
    )
    .to(state, { focus: 0, duration: 0.35, onUpdate: focus }, "+=0.5")
    .call(() => {
      delete cardAt(step).dataset.active
    })
    .addLabel("pan")
    .to(
      state,
      { travel: 1, duration: 2, ease: "power2.inOut", onUpdate: pan },
      "pan",
    )
    .to(
      state,
      { zoom: 0.78, duration: 1, ease: "sine.inOut", onUpdate: zoom },
      "pan",
    )
    .to(
      state,
      { zoom: 1, duration: 1, ease: "sine.inOut", onUpdate: zoom },
      "pan+=1",
    )
  return timeline
}

function useTour(stopped: boolean) {
  const wall = useRef<HTMLDivElement>(null)
  const timeline = useRef<gsap.core.Timeline | null>(null)
  const visible = useRef(false)
  const paused = useRef(stopped)
  useEffect(() => {
    paused.current = stopped
    timeline.current?.paused(stopped || !visible.current)
  }, [stopped])

  useEffect(() => {
    const element = wall.current
    if (!element) return
    gsap.registerPlugin(ScrollTrigger)
    const tour = createTour(element)
    timeline.current = tour
    function syncVisibility(active: boolean) {
      visible.current = active && !document.hidden
      tour.paused(paused.current || !visible.current)
    }
    const trigger = ScrollTrigger.create({
      trigger: element.parentElement,
      start: "top bottom",
      end: "bottom top",
      onToggle: (self) => syncVisibility(self.isActive),
    })
    const sync = () => syncVisibility(trigger.isActive)
    sync()
    document.addEventListener("visibilitychange", sync)
    return () => {
      document.removeEventListener("visibilitychange", sync)
      trigger.kill()
      tour.kill()
      timeline.current = null
    }
  }, [])
  return wall
}

type WallProps = {
  suspended: boolean
}

export function PortfolioWall({ suspended }: WallProps) {
  const [paused, setPaused] = useState(true)
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setPaused(motion.matches)
    sync()
    motion.addEventListener("change", sync)
    return () => motion.removeEventListener("change", sync)
  }, [])
  const wall = useTour(paused || suspended)

  return (
    <section
      className={styles.wall}
      aria-label="پیش‌نمایش نمونه‌کارها"
      dir="ltr"
    >
      {/* The stationary portfolio button provides keyboard access to every project. */}
      <div className={styles.tracks} aria-hidden="true">
        <div className={styles.camera} ref={wall}>
          {tracks.map((items, i) => (
            <div
              key={i}
              data-track={i}
              className={styles.track}
              style={{ transform: `translateX(${position(i, tracks.length)})` }}
            >
              {items.map((id, j) => {
                const { title, caption, image, url } = portfolioImage(id)
                return (
                  <div
                    key={j}
                    className={styles.project}
                    data-project={id}
                    style={{
                      height: `${heightRatio(i, j) * 100}%`,
                      transform: `translateY(${position(j + offsets[i], rows, heightRatio(i, j))})`,
                    }}
                  >
                    <CardContainer
                      containerClassName="py-0 w-full h-full"
                      className="h-full w-full"
                    >
                      <CardBody
                        className={`relative h-full w-full ${styles.frame}`}
                      >
                        <CardItem
                          as="a"
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`مشاهدهٔ وب‌سایت ${title} (در زبانهٔ جدید)`}
                          translateZ={6}
                          className={`block h-full w-full ${styles.preview}`}
                        >
                          <div className={styles.page} data-page="">
                            <Image
                              {...image}
                              unoptimized
                              alt={title}
                              loading="eager"
                            />
                          </div>
                          <span className={styles.label} dir="rtl">
                            <strong>{title}</strong>
                            <span>{caption}</span>
                          </span>
                        </CardItem>
                      </CardBody>
                    </CardContainer>
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        className={styles.pause}
        onClick={() => setPaused(!paused)}
        aria-label={paused ? "پخش حرکت نمونه‌کارها" : "توقف حرکت نمونه‌کارها"}
      >
        {paused ? (
          <Play fill="currentColor" size={19} />
        ) : (
          <Pause fill="currentColor" size={19} />
        )}
      </button>
    </section>
  )
}
