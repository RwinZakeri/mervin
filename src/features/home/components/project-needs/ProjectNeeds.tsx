"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowLeft, Pause, Play } from "lucide-react"
import { phone } from "../hero/content"
import { TextHover } from "@/src/share/ui/custom/TextHover"
import styles from "./project-needs.module.css"

const needs = [
  {
    label: "می‌خواهم یک وب‌سایت داشته باشم",
    steps: [
      "شناخت کسب‌وکار و نیازسنجی",
      "انتخاب قالب یا طراحی اختصاصی",
      "طراحی و توسعه وب‌سایت",
      "تست، بهینه‌سازی و راه‌اندازی",
      "تحویل، آموزش و پشتیبانی توافق‌شده",
    ],
    outcome: "وب‌سایتی متناسب با نیاز و اهداف کسب‌وکار",
  },
  {
    label: "می‌خواهم فروش بیشتری داشته باشم",
    steps: [
      "تحلیل وضعیت کسب‌وکار و وب‌سایت",
      "بهبود تجربه کاربری و مسیر خرید",
      "بهینه‌سازی فنی سایت برای سئو",
      "اندازه‌گیری رفتار کاربران",
      "بهینه‌سازی مسیر تبدیل به مشتری",
    ],
    outcome: "هدف: جذب مشتریان بیشتر و افزایش فرصت‌های فروش",
  },
  {
    label: "می‌خواهم هزینه‌هایم را کاهش دهم",
    steps: [
      "شناسایی فرایندهای تکراری و پرهزینه",
      "طراحی راهکار اتوماسیون و هوش مصنوعی",
      "پیاده‌سازی و اتصال به سیستم‌های موجود",
      "افزایش سرعت و دقت فرایندها",
      "اندازه‌گیری و بهینه‌سازی هزینه‌ها",
    ],
    outcome: "هدف: کاهش هزینه، خطای انسانی و زمان انجام کارها",
  },
  {
    label: "می‌خواهم ایده‌ام را به محصول تبدیل کنم",
    steps: [
      "تحلیل ایده و اعتبارسنجی نیاز بازار",
      "تعریف امکانات نسخه اولیه محصول",
      "طراحی تجربه کاربری و معماری نرم‌افزار",
      "توسعه و عرضه نسخه اولیه",
      "دریافت بازخورد و توسعه محصول",
    ],
    outcome: "محصول دیجیتال قابل استفاده و توسعه",
  },
  {
    label: "می‌خواهم کسب‌وکارم را دیجیتالی کنم",
    steps: [
      "تحلیل ساختار و فرایندهای سازمان",
      "طراحی سیستم مدیریتی اختصاصی",
      "توسعه و یکپارچه‌سازی اطلاعات",
      "راه‌اندازی داشبورد و گزارش‌های مدیریتی",
      "آموزش و بهینه‌سازی فرایندها",
    ],
    outcome: "هدف: مدیریت یکپارچه و تصمیم‌گیری بهتر",
  },
]

const desktopPaths = [44, 132, 220, 308, 396].map(
  (y) => `M360 ${y} C270 ${y} 270 220 180 220`,
)
const mobilePaths = [35, 105, 175, 245, 315].map(
  (y) => `M64 ${y} C43 ${y} 32 ${y + 14} 32 ${y + 30} V350`,
)

function FlowPath({
  path,
  active,
  output = false,
}: {
  path: string
  active: boolean
  output?: boolean
}) {
  return (
    <g className={styles.flow} data-active={active} data-output={output}>
      <path d={path} className={styles.track} />
      <path d={path} pathLength={100} className={styles.glow} />
      <path d={path} pathLength={100} className={styles.pulse} />
    </g>
  )
}

function Beam({
  mobile = false,
  selected,
}: {
  mobile?: boolean
  selected: number
}) {
  const paths = mobile ? mobilePaths : desktopPaths
  const ordered = paths.map((path, index) => ({ path, index }))
  // Draw the selected branch last so its shared junction stays bright.
  const branches = [
    ...ordered.filter(({ index }) => index !== selected),
    ordered[selected],
  ]

  return (
    <svg
      className={mobile ? styles.mobileBeam : styles.desktopBeam}
      viewBox={mobile ? "0 0 64 350" : "0 0 360 440"}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {branches.map(({ path, index }) => (
        <FlowPath key={index} path={path} active={index === selected} />
      ))}
      {!mobile && <FlowPath path="M180 220 C90 220 94 44 0 44" active output />}
    </svg>
  )
}

export function ProjectNeeds() {
  const section = useRef<HTMLElement>(null)
  const [selected, setSelected] = useState(0)
  const [revision, setRevision] = useState(0)
  const [inView, setInView] = useState(false)
  const [entered, setEntered] = useState(false)
  const [paused, setPaused] = useState(false)
  const [documentVisible, setDocumentVisible] = useState(true)

  useEffect(() => {
    const element = section.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
        if (entry.isIntersecting) setEntered(true)
      },
      { threshold: 0.12 },
    )
    const onVisibility = () => setDocumentVisible(!document.hidden)
    observer.observe(element)
    document.addEventListener("visibilitychange", onVisibility)
    onVisibility()
    return () => {
      observer.disconnect()
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [])

  return (
    <section
      ref={section}
      id="project-needs"
      className={styles.section}
      aria-labelledby="project-needs-title"
      dir="rtl"
      data-entered={entered}
      data-running={inView && documentVisible && !paused}
    >
      <div className={styles.container}>
        <div className={styles.intro}>
          <div>
            <TextHover as="h2" id="project-needs-title">
              برای پروژه‌تان چه نیاز دارید؟
            </TextHover>
            <p>هدف خود را انتخاب کنید تا مسیر همکاری با مروین را ببینید.</p>
          </div>
          <button
            type="button"
            className={styles.motionToggle}
            aria-label={
              paused ? "ادامه انیمیشن اتصالات" : "توقف انیمیشن اتصالات"
            }
            title={paused ? "ادامه انیمیشن اتصالات" : "توقف انیمیشن اتصالات"}
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? (
              <Play size={16} aria-hidden="true" />
            ) : (
              <Pause size={16} aria-hidden="true" />
            )}
          </button>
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
                    setRevision((current) => current + 1)
                  }}
                >
                  <span>{need.label}</span>
                  <span className={styles.port} aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
          <Beam key={`desktop-${revision}`} selected={selected} />
          <Beam key={`mobile-${revision}`} selected={selected} mobile />
          <div className={styles.hub} aria-hidden="true">
            <span key={revision} className={styles.hubLight} />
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
          <svg
            key={revision}
            className={styles.mobileOutput}
            viewBox="0 0 64 28"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <FlowPath path="M32 0 V28" active output />
          </svg>
          <div
            id="project-needs-result"
            className={styles.result}
            aria-live="polite"
            aria-atomic="true"
            aria-label="مسیر اجرای پروژه"
          >
            <ol key={revision} className={styles.steps}>
              {needs[selected].steps.map((step, index) => (
                <li key={step} className={styles.step}>
                  <div className={styles.stepCard}>
                    <span>{step}</span>
                  </div>
                  {index < needs[selected].steps.length - 1 && (
                    <svg
                      className={styles.stepConnector}
                      viewBox="0 0 12 24"
                      aria-hidden="true"
                    >
                      <FlowPath path="M6 0 V24" active />
                    </svg>
                  )}
                </li>
              ))}
            </ol>
            <p className={styles.screenReaderOnly}>{needs[selected].outcome}</p>
          </div>
          <div className={styles.resultFooter}>
            <p aria-hidden="true">{needs[selected].outcome}</p>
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
