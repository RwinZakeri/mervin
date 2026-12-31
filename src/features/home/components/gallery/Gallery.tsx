"use client"

import Image from "next/image"
import { useContext, useRef } from "react"
import { useGSAP } from "@gsap/react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { projects, type Project } from "../hero/content"
import { PreviewContext } from "../hero/PreviewContext"
import { TextHover } from "@/src/share/ui/custom/TextHover"
import styles from "./gallery.module.css"

function ProjectCard({ id }: { id: Project }) {
  const preview = useContext(PreviewContext)
  const title = projects[id]
  return (
    <div className={styles.cell} data-project-id={id}>
      <button
        type="button"
        className={styles.card}
        dir="rtl"
        aria-label={`${title}، طرح مفهومی`}
        aria-haspopup="dialog"
        onClick={() => preview(id)}
      >
        <span className={styles.category}>{title}</span>
        <span className={styles.screen}>
          <Image
            unoptimized
            loading={id === "banking" ? "eager" : "lazy"}
            src={`/images/hero/${id}.webp`}
            width={720}
            height={540}
            alt=""
          />
        </span>
        <span className="sr-only">طرح مفهومی</span>
      </button>
    </div>
  )
}

export function Gallery() {
  const section = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger)
      const media = gsap.matchMedia()
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = section.current!.querySelectorAll("button")
        cards.forEach((card) => {
          gsap.from(card, {
            y: 28,
            opacity: 0,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: card.parentElement,
              start: "top 96%",
              once: true,
            },
          })
        })
      })
      return () => media.revert()
    },
    { scope: section },
  )

  return (
    <section
      ref={section}
      className={styles.gallery}
      id="gallery"
      aria-labelledby="gallery-heading"
    >
      <div className={styles.container}>
        <div className={styles.grid} dir="ltr">
          <div className={styles.intro} dir="rtl">
            <TextHover as="h2" group id="gallery-heading">
              <span data-ink="">از ایده تا</span>{" "}
              <span data-ink="">محصول دیجیتال</span>
            </TextHover>
            <p>
              راهکارهای نرم‌افزاری مروین برای نیازهای متنوع کسب‌وکارها؛ از طراحی
              وب‌سایت تا توسعه پلتفرم‌های اختصاصی و سامانه‌های هوشمند. هر کارت
              یک طرح مفهومی از این توانمندی‌ها را نشان می‌دهد.
            </p>
          </div>
          <ProjectCard id="banking" />
          <div className={styles.inner}>
            <ProjectCard id="workflow" />
            <ProjectCard id="audio" />
            <ProjectCard id="notes" />
          </div>
          <div className={styles.outer}>
            <ProjectCard id="forma" />
            <ProjectCard id="branding" />
          </div>
          <div className={styles.lower}>
            <ProjectCard id="crm" />
            <ProjectCard id="studio" />
          </div>
          <ProjectCard id="mobile" />
        </div>
      </div>
    </section>
  )
}
