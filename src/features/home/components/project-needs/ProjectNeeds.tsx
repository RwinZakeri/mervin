"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowLeft } from "lucide-react"
import { phone } from "../hero/content"
import styles from "./project-needs.module.css"

const needs = [
  {
    label: "می‌خواهم یک محصول بسازم",
    services: [
      "توسعه وب",
      "توسعه اپلیکیشن موبایل",
      "توسعه نرم‌افزار به‌عنوان سرویس",
    ],
  },
  {
    label: "می‌خواهم تجربه کاربری را بهبود بدهم",
    services: ["طراحی رابط و تجربه کاربری", "طراحی هویت برند"],
  },
  {
    label: "می‌خواهم کارهای تکراری را خودکار کنم",
    services: ["خودکارسازی فرایندهای کسب‌وکار", "هوش مصنوعی"],
  },
]

const desktopPaths = [45, 135, 225].map(
  (y) => `M360 ${y} C270 ${y} 280 135 180 135 H0`,
)
const mobilePaths = [35, 105, 175].map(
  (y) => `M48 ${y} Q24 ${y} 24 ${y + 22} V210`,
)

function Beam({
  mobile = false,
  selected,
  pulse,
}: {
  mobile?: boolean
  selected: number
  pulse: number
}) {
  const paths = mobile ? mobilePaths : desktopPaths
  return (
    <svg
      className={mobile ? styles.mobileBeam : styles.desktopBeam}
      viewBox={mobile ? "0 0 48 210" : "0 0 360 270"}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {!mobile &&
        paths.map((path) => (
          <path key={path} d={path} className={styles.track} />
        ))}
      <path d={paths[selected]} className={styles.activeTrack} />
      {pulse > 0 && (
        <path
          key={pulse}
          d={paths[selected]}
          pathLength={100}
          className={styles.pulse}
        />
      )}
    </svg>
  )
}

export function ProjectNeeds() {
  const section = useRef<HTMLElement>(null)
  const [selected, setSelected] = useState(0)
  const [pulse, setPulse] = useState(0)

  useEffect(() => {
    const element = section.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setPulse((current) => Math.max(current, 1))
        observer.disconnect()
      },
      { threshold: 0.45 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={section}
      id="project-needs"
      className={styles.section}
      aria-labelledby="project-needs-title"
      dir="rtl"
    >
      <div className={styles.container}>
        <div className={styles.intro}>
          <h2 id="project-needs-title">برای پروژه‌تان چه نیاز دارید؟</h2>
          <p>نیازتان را انتخاب کنید تا خدمات مرتبط را ببینید.</p>
        </div>
        <div className={styles.diagram}>
          <div className={styles.choices} role="group" aria-label="نیاز پروژه">
            {needs.map((need, index) => (
              <div className={styles.choiceSlot} key={need.label}>
                <button
                  type="button"
                  className={styles.choice}
                  aria-pressed={index === selected}
                  aria-controls="project-needs-result"
                  onClick={() => {
                    setSelected(index)
                    setPulse((current) => current + 1)
                  }}
                >
                  <span>{need.label}</span>
                  <span className={styles.port} aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
          <Beam selected={selected} pulse={pulse} />
          <Beam selected={selected} pulse={pulse} mobile />
          <div className={styles.hub} aria-hidden="true">
            <svg viewBox="0 0 24 24" width="30" height="30">
              <path
                d="M2 20V4l10 7 10-7v16h-3V10l-7 5-7-5v10ZM7 20v-6l5 3.6 5-3.6v6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className={styles.result}>
            <h3>خدمات پیشنهادی مروین</h3>
            <div
              id="project-needs-result"
              aria-live="polite"
              aria-atomic="true"
            >
              <ul>
                {needs[selected].services.map((service) => (
                  <li key={service}>{service}</li>
                ))}
              </ul>
            </div>
            <a className={styles.inquiry} href={`tel:${phone}`}>
              گفت‌وگو درباره پروژه
              <ArrowLeft aria-hidden="true" size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
