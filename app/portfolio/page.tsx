import type { Metadata } from "next"
import { PortfolioPage } from "@/src/features/portfolio/PortfolioPage"

export const metadata: Metadata = {
  title: "نمونه‌کارها | مروین",
  description: "منتخبی از پروژه‌های طراحی و توسعهٔ مروین.",
}

export default function Page() {
  return <PortfolioPage />
}
