"use client"

import Image from "next/image"
import Link from "next/link"
import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowUpLeft,
  ChevronDown,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react"
import { useRef, useState } from "react"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/src/share/ui/shadcn/dialog"
import { phone } from "@/src/features/home/components/hero/content"
import {
  featuredProject,
  portfolioCategories,
  portfolioProjects,
  type Project,
  type Screenshot,
} from "./projects"
import styles from "./portfolio.module.css"

const projectCount = new Intl.NumberFormat("fa-IR")

function searchKey(value: string) {
  return value
    .normalize("NFKC")
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[\s\u200c\u200d\p{M}]/gu, "")
    .toLowerCase()
}

function ProjectCard({
  project,
  featured,
  onPreview,
}: {
  project: Project
  featured: boolean
  onPreview: (project: Project, trigger: HTMLButtonElement) => void
}) {
  const { title, domain, url, image } = project

  return (
    <li className={featured ? styles.featured : undefined}>
      <article>
        {image && (
          <div className={styles.cover}>
            <Image
              src={image.src}
              alt=""
              fill
              sizes={
                featured
                  ? "(max-width: 767px) 94vw, (max-width: 1280px) 65vw, 880px"
                  : "(max-width: 767px) 94vw, (max-width: 1280px) 47vw, 628px"
              }
              loading={featured ? "eager" : "lazy"}
              fetchPriority={featured ? "high" : undefined}
            />
          </div>
        )}
        <div className={styles.cardText}>
          <div className={styles.cardTitle}>
            <h2>{title}</h2>
            <bdi dir="ltr">{domain}</bdi>
          </div>
          <div className={styles.cardActions}>
            {image && (
              <button
                type="button"
                aria-label={`مشاهدهٔ پیش‌نمایش ${title}`}
                aria-haspopup="dialog"
                className={styles.previewButton}
                onClick={(event) => onPreview(project, event.currentTarget)}
              >
                مشاهدهٔ پیش‌نمایش
                <ArrowDownLeft aria-hidden="true" size={17} />
              </button>
            )}
            {url && (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.siteLink}
                aria-label={`مشاهدهٔ سایت ${title}`}
              >
                مشاهدهٔ سایت
                <ArrowUpLeft aria-hidden="true" size={17} />
              </a>
            )}
          </div>
        </div>
      </article>
    </li>
  )
}

function ProjectPreview({
  project,
  image,
  light,
  onClose,
  onRestoreFocus,
}: {
  project: Project
  image: Screenshot
  light: boolean
  onClose: () => void
  onRestoreFocus: () => void
}) {
  const { title, caption = "نمونه‌کار", panelImage } = project
  const [dashboard, setDashboard] = useState(false)
  const viewer = useRef<HTMLDivElement>(null)
  const preview = dashboard && panelImage ? panelImage : image
  const imageLabel = dashboard ? `داشبورد ${title}` : `تصویر ${title}`

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className={styles.dialog}
        data-light={light}
        showCloseButton={false}
        onCloseAutoFocus={(event) => {
          event.preventDefault()
          onRestoreFocus()
        }}
      >
        <div className={styles.dialogBar}>
          <div>
            <DialogTitle className={styles.dialogTitle}>{title}</DialogTitle>
            <DialogDescription className={styles.dialogDescription}>
              {dashboard ? "داشبورد" : caption}
            </DialogDescription>
          </div>
          <div className={styles.dialogActions}>
            {panelImage && (
              <button
                type="button"
                className={styles.imageToggle}
                onClick={() => {
                  setDashboard(!dashboard)
                  if (viewer.current) viewer.current.scrollTop = 0
                }}
              >
                {dashboard ? "مشاهدهٔ وب‌سایت" : "مشاهدهٔ داشبورد"}
              </button>
            )}
            <DialogClose
              className={styles.iconButton}
              aria-label="بستن پیش‌نمایش"
            >
              <X aria-hidden="true" size={20} />
            </DialogClose>
          </div>
        </div>
        <div
          ref={viewer}
          className={styles.viewer}
          tabIndex={0}
          role="region"
          aria-label="تصویر نمونه‌کار"
        >
          <Image
            key={preview.src}
            {...preview}
            alt={imageLabel}
            loading="eager"
            unoptimized
          />
        </div>
      </DialogContent>
    </Dialog>
  )
}

export function PortfolioPage() {
  const [light, setLight] = useState(false)
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("")
  const [selected, setSelected] = useState<Project | null>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const search = useRef<HTMLInputElement>(null)
  const normalizedQuery = searchKey(query).replace(
    /^(https?:\/\/)?www\.|^https?:\/\//,
    "",
  )
  const results = portfolioProjects.filter((project) => {
    if (category && project.category !== category) return false

    const address = (project.url ?? project.domain).replace(/^https?:\/\//, "")
    return (
      searchKey(project.title).includes(normalizedQuery) ||
      searchKey(address).includes(normalizedQuery)
    )
  })
  const count = projectCount.format(results.length)

  function openPreview(project: Project, button: HTMLButtonElement) {
    trigger.current = button
    setSelected(project)
  }

  return (
    <div className={styles.page} data-light={light}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/" className={styles.brand} aria-label="مروین" dir="ltr">
            <svg viewBox="0 0 24 24" width="23" height="23" aria-hidden="true">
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
          <Link href="/" className={styles.homeLink}>
            <ArrowLeft aria-hidden="true" size={16} />
            صفحهٔ اصلی
          </Link>
          <button
            type="button"
            className={styles.iconButton}
            aria-label={light ? "حالت تیره" : "حالت روشن"}
            onClick={() => setLight(!light)}
          >
            {light ? (
              <Moon aria-hidden="true" size={19} />
            ) : (
              <Sun aria-hidden="true" size={19} />
            )}
          </button>
        </div>
      </header>
      <main className={styles.shell}>
        <div className={styles.intro}>
          <h1>نمونه‌کارها</h1>
          <p>منتخبی از پروژه‌های طراحی و توسعهٔ مروین.</p>
        </div>

        <div className={styles.toolbar}>
          <div className={styles.filters}>
            <label className={styles.search}>
              <Search aria-hidden="true" size={19} />
              <span className="sr-only">جست‌وجو در نمونه‌کارها</span>
              <input
                ref={search}
                type="search"
                dir="auto"
                value={query}
                placeholder="جست‌وجو بر اساس نام یا دامنه"
                onChange={(event) => setQuery(event.currentTarget.value)}
              />
            </label>
            <label className={styles.category}>
              <span className="sr-only">دسته‌بندی نمونه‌کارها</span>
              <select
                value={category}
                onChange={(event) => setCategory(event.currentTarget.value)}
              >
                <option value="">همهٔ دسته‌بندی‌ها</option>
                {portfolioCategories.map(({ id, label }) => (
                  <option key={id} value={id}>
                    {label}
                  </option>
                ))}
              </select>
              <ChevronDown size={17} aria-hidden="true" />
            </label>
          </div>
          <p className={styles.count} role="status">
            {results.length === 0
              ? "نمونه‌کاری پیدا نشد."
              : `${count} نمونه‌کار`}
          </p>
        </div>

        {results.length > 0 && (
          <ul className={styles.grid} aria-label="فهرست نمونه‌کارها">
            {results.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                featured={project === featuredProject && !normalizedQuery}
                onPreview={openPreview}
              />
            ))}
          </ul>
        )}

        <footer className={styles.inquiry}>
          <p>برای پروژهٔ خود با مروین گفت‌وگو کنید.</p>
          <a href={`tel:${phone}`}>
            شروع یک پروژه
            <ArrowLeft aria-hidden="true" size={18} />
          </a>
        </footer>
      </main>
      {selected?.image && (
        <ProjectPreview
          key={selected.id}
          project={selected}
          image={selected.image}
          light={light}
          onClose={() => setSelected(null)}
          onRestoreFocus={() => {
            const target = trigger.current?.isConnected
              ? trigger.current
              : search.current
            target?.focus({ preventScroll: true })
          }}
        />
      )}
    </div>
  )
}
