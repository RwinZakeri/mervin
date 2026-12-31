import type { Metadata } from "next"
import { AboutPage } from "@/src/features/about/AboutPage"

export const metadata: Metadata = {
  title: "درباره ما | مروین",
  description:
    "با مروین، شرکت توسعه نرم‌افزار، رویکرد ما به طراحی محصول، مهندسی نرم‌افزار و فرایند همکاری آشنا شوید.",
}

export default function Page() {
  return <AboutPage />
}
