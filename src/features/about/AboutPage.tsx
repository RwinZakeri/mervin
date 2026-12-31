"use client"

import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowDownLeft,
  ArrowLeft,
  BrainCircuit,
  Code2,
  Fingerprint,
  Layers3,
  Smartphone,
  Workflow,
  Boxes,
} from "lucide-react"
import { useGSAP } from "@gsap/react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useSiteLayout } from "@/src/share/ui/site-header/SiteLayout"
import { services } from "@/src/features/home/components/hero/content"
import {
  portfolioImage,
  type PortfolioProject,
} from "@/src/features/home/components/hero/portfolio"
import { CubeField } from "@/src/share/ui/custom/CubeField"
import { TextHover } from "@/src/share/ui/custom/TextHover"
import styles from "./about.module.css"

const expertise = [
  {
    index: 0,
    icon: Code2,
    description: "وب‌سایت‌ها و سامانه‌های متناسب با نیاز کسب‌وکار.",
  },
  {
    index: 1,
    icon: Smartphone,
    description: "تجربه دیجیتال در دسترس کاربران موبایل.",
  },
  {
    index: 2,
    icon: BrainCircuit,
    description: "به‌کارگیری هوش مصنوعی در محصولات و فرایندها.",
  },
  {
    index: 3,
    icon: Layers3,
    description: "تبدیل نیاز کاربران به رابطی روشن و قابل استفاده.",
  },
  {
    index: 4,
    icon: Fingerprint,
    description: "هویت بصری یکپارچه برای حضور دیجیتال برند.",
  },
  {
    index: 5,
    icon: Boxes,
    description: "محصولات نرم‌افزاری سرویس‌محور با قابلیت توسعه.",
  },
  {
    index: 6,
    icon: Workflow,
    description: "ساده‌سازی گردش کار و کاهش فعالیت‌های تکراری.",
  },
]

const steps = [
  {
    title: "شناخت و تحلیل",
    description: "نیاز کاربران، اهداف کسب‌وکار و محدوده پروژه را مشخص می‌کنیم.",
  },
  {
    title: "طراحی و برنامه‌ریزی",
    description:
      "مسیر تجربه کاربری، معماری و اولویت‌های توسعه را تعریف می‌کنیم.",
  },
  {
    title: "توسعه و ارزیابی",
    description:
      "محصول را مرحله‌به‌مرحله می‌سازیم و عملکرد آن را بررسی می‌کنیم.",
  },
  {
    title: "تحویل و مسیر رشد",
    description: "محصول را برای بهره‌برداری و توسعه‌های بعدی آماده می‌کنیم.",
  },
]

const statement =
  "محصولات دیجیتال باید مسئله‌ای واقعی را حل کنند، تجربه‌ای ارزشمند بسازند و هم‌زمان قابلیت رشد داشته باشند."
const selectedProjects: PortfolioProject[] = ["vidans", "limoome", "hamyan"]

function BrandArtwork() {
  const mark = "M2 20V4l10 7 10-7v16h-3V10l-7 5-7-5v10ZM7 20v-6l5 3.6 5-3.6v6"
  return (
    <div className={styles.artwork} aria-hidden="true" dir="ltr">
      <div className={styles.artGrid} />
      <div className={styles.artFrame}>
        <div className={styles.artRing} />
        <div className={styles.artRingInner} />
        <div className={styles.artHorizon} />
        <div className={styles.artVertical} />
        <svg className={styles.mark} viewBox="0 0 24 24">
          <path d={mark} className={styles.markBase} strokeLinejoin="round" />
          <path
            d={mark}
            className={styles.markDraw}
            data-mark-draw
            pathLength="1"
            strokeLinejoin="round"
          />
        </svg>
        <span className={styles.artCorner} />
        <span className={styles.artCorner} />
        <span className={styles.artCorner} />
        <span className={styles.artCorner} />
      </div>
      <span className={styles.artWordmark}>MERVIN</span>
    </div>
  )
}

export function AboutPage() {
  const root = useRef<HTMLElement>(null)
  const { light } = useSiteLayout()

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger)
      const media = gsap.matchMedia()
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const element = root.current
        if (!element) return
        const entrance = element.querySelectorAll("[data-entrance]")
        gsap.from(entrance, {
          y: 22,
          opacity: 0.45,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
        })
        gsap.fromTo(
          "[data-mark-draw]",
          { strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            duration: 1.7,
            ease: "power2.inOut",
          },
        )
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((item) => {
          gsap.from(item, {
            y: 24,
            opacity: 0.5,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: item, start: "top 94%", once: true },
          })
        })
        gsap.fromTo(
          "[data-word]",
          { opacity: 0.55 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-statement]",
              start: "top 86%",
              end: "center 48%",
              scrub: 0.5,
            },
          },
        )
        gsap.fromTo(
          "[data-progress]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-process]",
              start: "top 72%",
              end: "bottom 60%",
              scrub: 0.45,
            },
          },
        )
      })
      return () => media.revert()
    },
    { scope: root },
  )

  return (
    <main ref={root} className={styles.page} data-light={light} dir="rtl">
      <div className={styles.shell}>
        <section className={styles.hero} aria-labelledby="about-heading">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow} data-entrance>
              درباره مروین
            </p>
            <TextHover as="h1" group id="about-heading" data-entrance>
              <span data-ink="">فناوری، از ایده</span>{" "}
              <br className={styles.desktopBreak} />
              <span data-ink="">تا</span> <span data-ink="">واقعیت.</span>
            </TextHover>
            <p className={styles.lead} data-entrance>
              ما در مروین، طراحی و مهندسی نرم‌افزار را برای ساخت محصولات دیجیتال
              کنار هم قرار می‌دهیم.
            </p>
            <div className={styles.actions} data-entrance>
              <Link href="/portfolio" className={styles.primary}>
                مشاهده نمونه‌کارها <ArrowLeft size={18} aria-hidden="true" />
              </Link>
              <a href="#about-intro" className={styles.secondary}>
                آشنایی بیشتر <ArrowDownLeft size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
          <BrandArtwork />
        </section>

        <section
          id="about-intro"
          className={styles.splitSection}
          aria-labelledby="intro-heading"
        >
          <div data-reveal>
            <p className={styles.eyebrow}>ما که هستیم</p>
            <TextHover as="h2" id="intro-heading">
              در نقطه تلاقی طراحی و مهندسی
            </TextHover>
          </div>
          <div className={styles.bodyCopy} data-reveal>
            <p>
              مروین یک شرکت توسعه نرم‌افزار است که در زمینه طراحی و ساخت محصولات
              دیجیتال فعالیت می‌کند؛ از وب‌سایت و اپلیکیشن تا نرم‌افزارهای
              سرویس‌محور، هوش مصنوعی و خودکارسازی فرایندها.
            </p>
            <p>
              مخاطبان ما از صاحبان ایده و استارتاپ‌ها تا کسب‌وکارهای کوچک و
              متوسط و سازمان‌های بزرگ هستند. هدف ما تبدیل نیاز هر پروژه به یک
              راهکار متناسب با کاربران و اهداف آن کسب‌وکار است.
            </p>
          </div>
        </section>

        <section
          className={styles.statementSection}
          aria-labelledby="statement-heading"
        >
          <CubeField wide />
          <p className={styles.eyebrow}>نگاه ما به فناوری</p>
          <TextHover
            as="h2"
            id="statement-heading"
            group
            data-statement
            aria-label={statement}
          >
            {statement.split(" ").map((word, index) => (
              <span key={index} data-word data-ink="" aria-hidden="true">
                {word}{" "}
              </span>
            ))}
          </TextHover>
          <div className={styles.principles}>
            <div data-reveal>
              <h3>مأموریت ما</h3>
              <p>
                طراحی و ساخت راهکارهای دیجیتال بر اساس مسئله واقعی، نیاز کاربران
                و اهداف کسب‌وکار.
              </p>
            </div>
            <div data-reveal>
              <h3>چشم‌انداز ما</h3>
              <p>
                توسعه محصولاتی که با تغییر نیازها سازگار بمانند و مسیر بهبود و
                رشد آن‌ها روشن باشد.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="expertise-heading">
          <div className={styles.sectionHead} data-reveal>
            <div>
              <p className={styles.eyebrow}>تخصص‌های ما</p>
              <TextHover as="h2" id="expertise-heading">
                از طراحی تا توسعه
              </TextHover>
            </div>
            <p>توانمندی‌های مروین برای ساخت و بهبود محصولات دیجیتال.</p>
          </div>
          <div className={styles.expertiseGrid}>
            {expertise.map(({ index, icon: Icon, description }) => (
              <article key={index} className={styles.expertise} data-reveal>
                <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <h3>{services[index]}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className={styles.processSection}
          aria-labelledby="process-heading"
        >
          <div className={styles.processIntro} data-reveal>
            <p className={styles.eyebrow}>فرایند همکاری</p>
            <TextHover as="h2" id="process-heading">
              از مسئله تا محصول
            </TextHover>
            <p>
              مسیر پیشنهادی همکاری، با توجه به نیاز و محدوده هر پروژه شکل
              می‌گیرد.
            </p>
          </div>
          <div className={styles.process} data-process>
            <div className={styles.processTrack} aria-hidden="true">
              <span data-progress />
            </div>
            <ol className={styles.processList}>
              {steps.map((step, index) => (
                <li key={step.title} className={styles.step} data-reveal>
                  <span className={styles.stepNumber} aria-hidden="true">
                    {new Intl.NumberFormat("fa-IR").format(index + 1)}
                  </span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          className={styles.section + " " + styles.workSection}
          aria-labelledby="work-heading"
        >
          <div className={styles.sectionHead} data-reveal>
            <div>
              <p className={styles.eyebrow}>نمونه‌کارها</p>
              <TextHover as="h2" id="work-heading">
                نگاهی به پروژه‌ها
              </TextHover>
            </div>
            <Link href="/portfolio" className={styles.secondary}>
              همه نمونه‌کارها <ArrowLeft size={18} aria-hidden="true" />
            </Link>
          </div>
          <div className={styles.workGrid}>
            {selectedProjects.map((id) => {
              const project = portfolioImage(id)
              const image =
                id === "vidans" && project.panelImage
                  ? project.panelImage
                  : project.image
              return (
                <figure key={id} className={styles.workCard} data-reveal>
                  <div className={styles.workImage}>
                    <Image
                      src={image.src}
                      alt={`نمایی از پروژه ${project.title}`}
                      fill
                      sizes="(max-width: 700px) 100vw, 33vw"
                    />
                  </div>
                  <figcaption>{project.title}</figcaption>
                </figure>
              )
            })}
          </div>
        </section>
      </div>
    </main>
  )
}
