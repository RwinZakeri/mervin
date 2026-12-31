import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { phone, services } from "@/src/features/home/components/hero/content"
import { TextHover } from "@/src/share/ui/custom/TextHover"
import effects from "@/src/share/ui/custom/effects.module.css"
import styles from "./site-footer.module.css"

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.inquiry}>
          <TextHover as="h2">برای پروژهٔ خود با مروین گفت‌وگو کنید.</TextHover>
          <a className={effects.noise} href={`tel:${phone}`}>
            شروع یک پروژه
            <ArrowLeft aria-hidden="true" size={18} />
          </a>
        </div>
        <div className={styles.columns}>
          <div>
            <div className={styles.brand} dir="ltr" lang="en">
              <svg
                viewBox="0 0 24 24"
                width="24"
                height="24"
                aria-hidden="true"
              >
                <path
                  d="M2 20V4l10 7 10-7v16h-3V10l-7 5-7-5v10ZM7 20v-6l5 3.6 5-3.6v6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </svg>
              MERVIN
            </div>
            <p>مروین، شرکت توسعهٔ نرم‌افزار</p>
          </div>
          <div>
            <h2>خدمات</h2>
            <ul>
              {services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>
          <nav aria-label="پیوندهای پایین صفحه">
            <h2>دسترسی سریع</h2>
            <ul>
              <li>
                <Link href="/">صفحهٔ اصلی</Link>
              </li>
              <li>
                <Link href="/portfolio">نمونه‌کارها</Link>
              </li>
              <li>
                <Link href="/about">درباره ما</Link>
              </li>
              <li>
                <Link href="/contact">ارتباط با ما</Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}
