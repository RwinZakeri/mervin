"use client"

import Image from "next/image"
import Link from "next/link"
import { useRef, useState, type PointerEvent, type ReactNode } from "react"
import { ArrowRight, CodeXml, Cpu, Smartphone } from "lucide-react"
import { useSiteLayout } from "@/src/share/ui/site-header/SiteLayout"
import { phone } from "./content"
import { Button } from "@/src/share/ui/shadcn/button"
import { PortfolioWall } from "./PortfolioWall"
import { PrismSweep } from "./PrismSweep"
import { portfolioIds, portfolioImage } from "./portfolio"
import { TitleLight } from "./TitleLight"
import { TextHover } from "@/src/share/ui/custom/TextHover"
import effects from "@/src/share/ui/custom/effects.module.css"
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
      <TextHover as="h1" group className={styles.headline}>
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
                data-ink=""
                className={styles.word}
                style={{ animationDelay: `${i * 95}ms` }}
              >
                {word}
              </span>
            </span>
          ))}
          <TitleLight />
          <span className={styles.headlineSelection} aria-hidden="true">
            <span className={styles.headlineFrame} />
          </span>
        </span>
      </TextHover>
      <p className={styles.description}>
        در <bdi className="font-semibold">MERVIN</bdi>، وب‌سایت کسب‌وکار شما را
        طراحی و توسعه می‌دهیم تا خدمات و محصولاتتان را به‌روشنی معرفی کنید.
      </p>
    </>
  )
}

function ProjectFolder() {
  return (
    <span className={styles.folder} aria-hidden="true">
      <svg viewBox="0 0 30 27">
        <path fill="#ffbe32" d="M1 6q0-3 3-3h7l3 3h12q3 0 3 3v13H1z" />
      </svg>
      {portfolioIds.slice(0, 3).map((id) => (
        <Image key={id} {...portfolioImage(id).image} alt="" unoptimized />
      ))}
      <svg viewBox="0 0 30 27">
        <path
          fill="#ff9f05"
          d="M0 12q0-2 2-2h26q2 0 2 2l-1 11q0 2-3 2H4q-3 0-3-2Z"
        />
        <path fill="#ffd15e" d="M0 12q0-2 2-2h26q2 0 2 2z" />
      </svg>
    </span>
  )
}

export function Hero({ children }: { children: ReactNode }) {
  const { light, panel, open } = useSiteLayout()
  const opening = useRef<HTMLDivElement>(null)

  const inquiry = (
    <Button asChild className={styles.primary}>
      <a className={effects.noise} href={`tel:${phone}`}>
        شروع یک پروژه
      </a>
    </Button>
  )

  return (
    <div className={styles.hero} data-light={light}>
      <main>
        <div className={styles.opening} ref={opening}>
          <PrismSweep container={opening} />
          <div className={styles.intro}>
            <button
              className={styles.pill}
              aria-haspopup="dialog"
              onClick={() => open("portfolio")}
              dir="ltr"
            >
              <ProjectFolder />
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
          <PortfolioWall suspended={panel !== null} />
        </div>
        {children}
      </main>
    </div>
  )
}
