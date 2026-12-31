"use client"

import Link from "next/link"
import { useRef, useState, type PointerEvent, type ReactNode } from "react"
import {
  ArrowRight,
  CodeXml,
  Cpu,
  Menu,
  Moon,
  Search,
  Smartphone,
  Sun,
} from "lucide-react"
import { Button } from "@/src/share/ui/shadcn/button"
import { navigation, phone, type Panel, type Project } from "./content"
import { HeroDialog } from "./HeroDialog"
import { PortfolioWall } from "./PortfolioWall"
import { portfolioIds, type PortfolioProject } from "./portfolio"
import { PrismSweep } from "./PrismSweep"
import { PreviewContext } from "./PreviewContext"
import styles from "./hero.module.css"

const headline = ["طراحی", "وب‌سایت"]
const entryEdges = ["top", "right", "bottom", "left"] as const

function Introduction() {
  const [entryEdge, setEntryEdge] = useState<(typeof entryEdges)[number]>()

  function highlightHeadline(event: PointerEvent<HTMLSpanElement>) {
    if (event.pointerType !== "mouse") return

    const { top, right, bottom, left } =
      event.currentTarget.getBoundingClientRect()
    const { clientX, clientY } = event
    const distances = [
      clientY - top,
      right - clientX,
      bottom - clientY,
      clientX - left,
    ]
    setEntryEdge(entryEdges[distances.indexOf(Math.min(...distances))])
  }

  return (
    <>
      <h1 className={styles.headline}>
        <span
          className={styles.headlineText}
          data-entry-edge={entryEdge}
          onPointerEnter={highlightHeadline}
          onPointerLeave={() => setEntryEdge(undefined)}
        >
          {headline.map((word, i) => (
            <span key={word}>
              {i > 0 && " "}
              <span
                className={styles.word}
                style={{ animationDelay: `${i * 95}ms` }}
              >
                {word}
              </span>
            </span>
          ))}
          <span className={styles.headlineSelection} aria-hidden="true">
            <span className={styles.headlineFrame} />
          </span>
        </span>
      </h1>
      <p className={styles.description}>
        در <bdi className="font-semibold">MERVIN</bdi>، وب‌سایت کسب‌وکار شما را
        طراحی و توسعه می‌دهیم تا خدمات و محصولاتتان را به‌روشنی معرفی کنید.
      </p>
    </>
  )
}

export function Hero({ children }: { children: ReactNode }) {
  const [light, setLight] = useState(false)
  const [panel, setPanel] = useState<Panel | null>(null)
  const [selected, setSelected] = useState<Project | PortfolioProject>(
    portfolioIds[0],
  )
  const previousFocus = useRef<HTMLElement | null>(null)
  const opening = useRef<HTMLDivElement>(null)

  function open(
    next: Panel,
    project: Project | PortfolioProject = portfolioIds[0],
  ) {
    if (!panel && document.activeElement instanceof HTMLElement) {
      previousFocus.current = document.activeElement
    }
    setSelected(project)
    setPanel(next)
  }

  const links = (
    <>
      <button onClick={() => open("services")}>{navigation.services}</button>
      <Link href="/portfolio">{navigation.portfolio}</Link>
      <button onClick={() => open("about")}>{navigation.about}</button>
      <a href={`tel:${phone}`}>ارتباط با ما</a>
    </>
  )
  const inquiry = (
    <Button asChild className={styles.primary}>
      <a href={`tel:${phone}`}>شروع یک پروژه</a>
    </Button>
  )

  return (
    <div className={styles.hero} data-light={light}>
      <header className={styles.header} dir="rtl">
        <Link href="/" className={styles.brand} aria-label="مروین" dir="ltr">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path
              d="M2 20V4l10 7 10-7v16h-3V10l-7 5-7-5v10ZM7 20v-6l5 3.6 5-3.6v6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
          MERVIN
        </Link>
        <nav className={styles.nav} aria-label="منوی اصلی">
          {links}
        </nav>
        <button
          className={styles.menu}
          onClick={() => open("menu")}
          aria-label="منو"
        >
          <Menu size={22} />
        </button>
        <div className={styles.headerActions}>
          <div className={styles.tools}>
            <button
              onClick={() => setLight(!light)}
              aria-label={light ? "حالت تیره" : "حالت روشن"}
            >
              {light ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <button aria-label="جستجو" onClick={() => open("search")}>
              <Search size={16} />
              <span>جستجو</span>
            </button>
          </div>
          {inquiry}
        </div>
      </header>
      <main>
        <div className={styles.opening} ref={opening}>
          <PrismSweep container={opening} />
          <div className={styles.intro}>
            <button
              className={styles.pill}
              onClick={() => open("portfolio")}
              dir="ltr"
            >
              <svg
                viewBox="0 0 30 27"
                width="26"
                height="24"
                aria-hidden="true"
              >
                <path fill="#ffbe32" d="M1 6q0-3 3-3h7l3 3h12q3 0 3 3v13H1z" />
                <rect
                  x="5"
                  y="2"
                  width="20"
                  height="17"
                  rx="2"
                  fill="#91b9f3"
                  transform="rotate(5 15 10)"
                />
                <rect x="4" y="5" width="22" height="16" rx="2" fill="#fff" />
                <path
                  fill="#ff9f05"
                  d="M0 12q0-2 2-2h26q2 0 2 2l-1 11q0 2-3 2H4q-3 0-3-2Z"
                />
                <path fill="#ffd15e" d="M0 12q0-2 2-2h26q2 0 2 2z" />
              </svg>
              <strong>پروژه‌ها</strong>
              <span>منتخب نمونه‌کارها</span>
              <ArrowRight size={16} />
            </button>
            <Introduction />
            <div className={styles.actions}>
              {inquiry}
              <Button asChild className={styles.secondary}>
                <Link href="/portfolio">مشاهده نمونه‌کارها</Link>
              </Button>
            </div>
            <ul className={styles.capabilities}>
              <li>
                <CodeXml />
                توسعه وب
              </li>
              <li>
                <Smartphone />
                اپلیکیشن موبایل
              </li>
              <li>
                <Cpu />
                هوش مصنوعی
              </li>
            </ul>
          </div>
          <PortfolioWall
            suspended={panel !== null}
            onPreview={(project) => open("portfolio", project)}
          />
        </div>
        <PreviewContext.Provider
          value={(project) => open("portfolio", project)}
        >
          {children}
        </PreviewContext.Provider>
      </main>
      {panel && (
        <HeroDialog
          panel={panel}
          light={light}
          selected={selected}
          openPanel={open}
          onClose={() => setPanel(null)}
          restoreFocus={() =>
            previousFocus.current?.focus({ preventScroll: true })
          }
        >
          {links}
        </HeroDialog>
      )}
    </div>
  )
}
