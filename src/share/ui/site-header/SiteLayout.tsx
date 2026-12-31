"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  createContext,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react"
import { Menu, Moon, Search, Sun } from "lucide-react"
import {
  navigation,
  phone,
  type Panel,
  type Project,
} from "@/src/features/home/components/hero/content"
import { HeroDialog } from "@/src/features/home/components/hero/HeroDialog"
import {
  portfolioIds,
  type PortfolioProject,
} from "@/src/features/home/components/hero/portfolio"
import { PreviewContext } from "@/src/features/home/components/hero/PreviewContext"
import { Button } from "@/src/share/ui/shadcn/button"
import effects from "@/src/share/ui/custom/effects.module.css"
import styles from "./site-header.module.css"

const SiteContext = createContext<{
  light: boolean
  panel: Panel | null
  open: (panel: Panel, project?: Project | PortfolioProject) => void
} | null>(null)

export function useSiteLayout() {
  const site = useContext(SiteContext)
  if (!site) throw new Error("Site layout context is unavailable")
  return site
}

export function SiteLayout({
  children,
  footer,
}: {
  children: ReactNode
  footer: ReactNode
}) {
  const [light, setLight] = useState(false)
  const [panel, setPanel] = useState<Panel | null>(null)
  const [selected, setSelected] = useState<Project | PortfolioProject>(
    portfolioIds[0],
  )
  const previousFocus = useRef<HTMLElement | null>(null)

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

  const pathname = usePathname()
  const links = (
    <>
      <Link
        href="/"
        aria-current={pathname === "/" ? "page" : undefined}
        onNavigate={() => setPanel(null)}
      >
        صفحهٔ اصلی
      </Link>
      <button onClick={() => open("services")}>{navigation.services}</button>
      <Link
        href="/portfolio"
        aria-current={pathname === "/portfolio" ? "page" : undefined}
        onNavigate={() => setPanel(null)}
      >
        {navigation.portfolio}
      </Link>
      <Link
        href="/about"
        aria-current={pathname === "/about" ? "page" : undefined}
        onNavigate={() => setPanel(null)}
      >
        {navigation.about}
      </Link>
      <Link
        href="/contact"
        aria-current={pathname === "/contact" ? "page" : undefined}
        onNavigate={() => setPanel(null)}
      >
        ارتباط با ما
      </Link>
    </>
  )
  const inquiry = (
    <Button asChild className={styles.primary}>
      <a className={effects.noise} href={`tel:${phone}`}>
        شروع یک پروژه
      </a>
    </Button>
  )

  return (
    <SiteContext.Provider value={{ light, panel, open }}>
      <div className={styles.site} data-site-theme="" data-light={light}>
        <header
          className={styles.header}
          data-overlay={pathname === "/"}
          dir="rtl"
        >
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
                onClick={() => setLight((current) => !current)}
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
        <PreviewContext.Provider
          value={(project) => open("portfolio", project)}
        >
          {children}
        </PreviewContext.Provider>
        {footer}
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
    </SiteContext.Provider>
  )
}
