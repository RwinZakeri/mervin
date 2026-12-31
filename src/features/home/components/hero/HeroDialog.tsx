import { useLayoutEffect, useRef, useState, type ReactNode } from "react"
import Image from "next/image"
import { ArrowLeft, ArrowRight, X } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogClose,
  DialogTitle,
  DialogDescription,
} from "@/src/share/ui/shadcn/dialog"
import {
  navigation,
  phone,
  services,
  projects,
  projectIds,
  type Panel,
  type Project,
} from "./content"
import {
  isPortfolioProject,
  portfolioIds,
  portfolioImage,
  type PortfolioProject,
} from "./portfolio"
import effects from "@/src/share/ui/custom/effects.module.css"
import styles from "./hero.module.css"

type DialogProps = {
  panel: Panel
  light: boolean
  selected: Project | PortfolioProject
  openPanel: (panel: Panel, project?: Project | PortfolioProject) => void
  onClose: () => void
  restoreFocus: () => void
  children: ReactNode
}

export function HeroDialog({
  panel,
  selected,
  light,
  openPanel,
  onClose,
  restoreFocus,
  children,
}: DialogProps) {
  const [query, setQuery] = useState("")
  const [showPanelImage, setShowPanelImage] = useState(false)
  const previewRegion = useRef<HTMLDivElement>(null)
  const searchTerm = query.trim()
  const results = portfolioIds.filter((id) =>
    portfolioImage(id).title.includes(searchTerm),
  )
  const project = isPortfolioProject(selected)
    ? portfolioImage(selected)
    : {
        title: projects[selected],
        caption: "طرح مفهومی",
        image: null,
        panelImage: undefined,
      }
  const { title, image } = project
  const panelImage = showPanelImage ? project.panelImage : undefined

  useLayoutEffect(() => {
    previewRegion.current?.scrollTo({ top: 0, behavior: "instant" })
  }, [selected, showPanelImage])

  const step = (direction: number) => {
    const ids: (Project | PortfolioProject)[] = image
      ? portfolioIds
      : projectIds
    const next = (ids.indexOf(selected) + direction + ids.length) % ids.length
    setShowPanelImage(false)
    openPanel("portfolio", ids[next])
  }

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
    >
      <DialogContent
        dir="rtl"
        className={styles.dialog}
        data-light={light}
        data-panel={panel}
        showCloseButton={false}
        onCloseAutoFocus={(event) => {
          event.preventDefault()
          restoreFocus()
        }}
        onKeyDown={(e) => {
          if (panel !== "portfolio") return
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault()
            step(e.key === "ArrowLeft" ? 1 : -1)
          }
        }}
      >
        <div className="flex items-center justify-between">
          <DialogTitle>{navigation[panel]}</DialogTitle>
          <DialogClose aria-label="بستن">
            <X size={20} />
          </DialogClose>
        </div>
        <DialogDescription className="sr-only">
          مروین، طراحی و توسعه محصولات دیجیتال
        </DialogDescription>
        {panel === "menu" && (
          <nav className="grid gap-5 text-right">{children}</nav>
        )}
        {panel === "portfolio" && (
          <>
            {project.panelImage && (
              <div
                role="group"
                aria-label="تصاویر پروژه"
                className="flex flex-wrap gap-2 text-sm"
              >
                <button
                  type="button"
                  aria-pressed={!showPanelImage}
                  className={styles.previewOption}
                  onClick={() => setShowPanelImage(false)}
                >
                  وب‌سایت
                </button>
                <button
                  type="button"
                  aria-pressed={showPanelImage}
                  className={styles.previewOption}
                  onClick={() => setShowPanelImage(true)}
                >
                  پنل کاربری
                </button>
              </div>
            )}
            {image ? (
              <div
                ref={previewRegion}
                role="region"
                aria-label="تصویر نمونه‌کار"
                tabIndex={0}
                className={styles.dialogPreview}
              >
                <Image
                  {...(panelImage ?? image)}
                  className="h-auto w-full"
                  alt={panelImage ? `پنل کاربری ${title}` : title}
                  unoptimized
                />
              </div>
            ) : (
              <Image
                className="mx-auto max-h-[58svh] w-auto rounded-lg object-contain"
                src={`/images/hero/${selected}.webp`}
                width={720}
                height={540}
                alt={title}
                unoptimized
              />
            )}
            <div className="flex items-center justify-between gap-2 text-center text-sm">
              <button
                onClick={() => step(-1)}
                aria-label={image ? "نمونه‌کار قبلی" : "طرح قبلی"}
              >
                <ArrowRight size={18} />
              </button>
              <p aria-live="polite">
                {title}
                <span className="block text-xs opacity-75">
                  {project.caption}
                </span>
              </p>
              <button
                onClick={() => step(1)}
                aria-label={image ? "نمونه‌کار بعدی" : "طرح بعدی"}
              >
                <ArrowLeft size={18} />
              </button>
            </div>
          </>
        )}
        {panel === "services" && (
          <ul className="grid gap-3">
            {services.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
        {panel === "about" && (
          <p className="leading-8">
            مروین یک شرکت توسعه نرم‌افزار است. برای استارتاپ‌ها، کسب‌وکارها و
            سازمان‌ها، وب‌سایت، اپلیکیشن موبایل و سامانه‌های هوشمند طراحی
            می‌کنیم و توسعه می‌دهیم.
          </p>
        )}
        {(panel === "about" || panel === "services") && (
          <a
            className={`${styles.primary} ${effects.noise}`}
            href={`tel:${phone}`}
          >
            شروع یک پروژه
          </a>
        )}
        {panel === "search" && (
          <>
            <input
              autoFocus
              type="search"
              placeholder="جستجو در نمونه‌کارها"
              aria-label="جستجو در نمونه‌کارها"
              className="rounded-md border border-current/25 p-3"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <div className="grid max-h-[45svh] gap-1 overflow-auto">
              {results.map((id) => {
                const { title, image } = portfolioImage(id)
                return (
                  <button
                    key={id}
                    className="flex items-center gap-3 rounded-md p-2 hover:bg-blue-500/15"
                    onClick={() => openPanel("portfolio", id)}
                  >
                    <Image
                      {...image}
                      alt=""
                      unoptimized
                      className="h-9 w-12 shrink-0 rounded object-cover object-top"
                    />
                    {title}
                  </button>
                )
              })}
              {!results.length && (
                <p role="status">نمونه‌کاری با این عنوان پیدا نشد.</p>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
