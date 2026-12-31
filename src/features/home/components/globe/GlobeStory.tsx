"use client"

import {
  Component,
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react"
import { Button } from "@/src/share/ui/shadcn/button"
import { DragSurface } from "./DragSurface"
import { GlobeRotation } from "./motion"
import { useGlobeScroll } from "./useGlobeScroll"
import { Pause, Play } from "lucide-react"
import { useSiteLayout } from "@/src/share/ui/site-header/SiteLayout"
import { TextHover } from "@/src/share/ui/custom/TextHover"
import styles from "./globe.module.css"

const GlobeScene = lazy(() => import("./GlobeScene"))
const lines = ["مشتری بعدی‌تان", "شاید در شهر دیگری باشد."]

// Keep the server-rendered globe and headline if the chunk or renderer fails.
class SceneBoundary extends Component<{
  children: ReactNode
  onFailure: () => void
}> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    this.props.onFailure()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

export function GlobeStory({ children }: { children: ReactNode }) {
  const section = useRef<HTMLElement>(null)
  const [rotation] = useState(() => new GlobeRotation())
  const visual = useRef<HTMLDivElement>(null)
  const [mode, setMode] = useState<"static" | "loading" | "ready" | "failed">(
    "static",
  )
  const [visible, setVisible] = useState(false)
  const [paused, setPaused] = useState(false)
  const { panel, light } = useSiteLayout()
  const playing = visible && !paused && !panel
  const ready = useCallback(() => setMode("ready"), [])
  const fallback = useCallback(() => setMode("failed"), [])

  useEffect(() => {
    const target = visual.current!
    const motion = matchMedia("(prefers-reduced-motion: no-preference)")
    let nearby = false
    let onscreen = false

    function syncMotion() {
      if (!nearby || !window.WebGL2RenderingContext) return
      setMode((current) => {
        if (current === "failed") return current
        if (!motion.matches) return "static"
        return current === "static" ? "loading" : current
      })
    }
    function syncVisibility() {
      setVisible(onscreen && !document.hidden)
    }
    const preload = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        nearby = true
        preload.disconnect()
        syncMotion()
      },
      { rootMargin: "650px 0px" },
    )
    const viewport = new IntersectionObserver(([entry]) => {
      onscreen = entry.isIntersecting
      syncVisibility()
    })
    preload.observe(target)
    viewport.observe(target)
    motion.addEventListener("change", syncMotion)
    document.addEventListener("visibilitychange", syncVisibility)
    return () => {
      preload.disconnect()
      viewport.disconnect()
      motion.removeEventListener("change", syncMotion)
      document.removeEventListener("visibilitychange", syncVisibility)
    }
  }, [])

  useGlobeScroll(section, rotation, mode === "failed")

  return (
    <section
      className={styles.section}
      ref={section}
      dir="rtl"
      id="globe"
      aria-labelledby="globe-heading"
    >
      <TextHover as="div" group className={styles.stage}>
        <h2 className={styles.title} id="globe-heading">
          {lines.map((line, i) => (
            <span key={line} className={styles.line}>
              {i > 0 && " "}
              {line.split(" ").map((word, index) => (
                <span key={word}>
                  {index > 0 && " "}
                  <span data-word="" data-ink="">
                    {word}
                  </span>
                </span>
              ))}
            </span>
          ))}
        </h2>
        <p className={styles.question}>
          <span data-ink="">وقتی وارد سایت شما می‌شود،</span>{" "}
          <strong data-ink="">می‌داند از کجا شروع کند؟</strong>
        </p>
        <p className={styles.closing}>
          <span data-ink="">در مروین، مسیر</span>{" "}
          <strong data-ink="">انتخاب تا ثبت سفارش</strong>{" "}
          <span data-ink="">را</span>{" "}
          <span data-ink="">برای مشتری‌تان ساده می‌کنیم.</span>
        </p>
        <div ref={visual} className={styles.visual} data-mode={mode}>
          <div className={styles.poster} aria-hidden="true">
            {children}
          </div>
          {(mode === "loading" || mode === "ready") && (
            <div className={styles.scene} aria-hidden="true">
              <SceneBoundary onFailure={fallback}>
                <Suspense fallback={null}>
                  <GlobeScene
                    playing={playing}
                    light={light}
                    rotation={rotation}
                    onReady={ready}
                    onFailure={fallback}
                  />
                </Suspense>
              </SceneBoundary>
            </div>
          )}
          {mode === "ready" && <DragSurface rotation={rotation} />}
        </div>
        {mode === "ready" && (
          <Button
            variant="ghost"
            size="icon-lg"
            className={styles.control}
            type="button"
            aria-label={paused ? "ادامهٔ چرخش زمین" : "توقف چرخش زمین"}
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? (
              <Play size={17} aria-hidden="true" />
            ) : (
              <Pause size={17} aria-hidden="true" />
            )}
          </Button>
        )}
      </TextHover>
    </section>
  )
}
