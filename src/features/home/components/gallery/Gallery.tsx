"use client"

import Image from "next/image"
import { useContext, useRef } from "react"
import { useGSAP } from "@gsap/react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { projects, type Project } from "../hero/content"
import { PreviewContext } from "../hero/PreviewContext"
import styles from "./gallery.module.css"

const highlights: Partial<Record<Project, string>> = {
  forma:
    "تصویر بزرگ هر بنا، بافت مصالح و نسبت نور و سایه را پیش از خواندن مشخصات پروژه نشان می‌دهد.",
  alpine:
    "نمای کوهستان در کنار راهنمای مسیرها به کوهنوردان کمک می‌کند پیش از سفر، مقصدشان را انتخاب کنند.",
}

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
        {highlights[id] && (
          <span className={styles.featureText}>
            <strong>{title}</strong>
            {highlights[id]}
          </span>
        )}
        <span className={styles.screen}>
          <Image
            unoptimized
            loading={id === "banking" ? "eager" : "lazy"}
            src={`/images/hero/${id}.webp`}
            width={720}
            height={540}
            alt={title}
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
            <h2 id="gallery-heading">
              نگاهی نزدیک‌تر به <span>محصولات دیجیتال</span>
            </h2>
            <p>
              طرح‌های مفهومی مروین برای بانکداری، برنامه‌ریزی سفر و خرید آنلاین
              را ببینید. برای بررسی جزئیات رابط کاربری، هر طرح را باز کنید.
            </p>
          </div>
          <ProjectCard id="banking" />
          <div className={styles.inner}>
            <ProjectCard id="workflow" />
            <ProjectCard id="audio" />
            <ProjectCard id="trips" />
          </div>
          <div className={styles.outer}>
            <ProjectCard id="forma" />
            <ProjectCard id="studio" />
          </div>
          <div className={styles.lower}>
            <ProjectCard id="metrics" />
            <ProjectCard id="notes" />
          </div>
          <ProjectCard id="alpine" />
        </div>
      </div>
    </section>
  )
}
