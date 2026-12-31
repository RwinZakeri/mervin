import localFont from "next/font/local"
import { SiteFooter } from "@/src/share/ui/site-footer/SiteFooter"
import { SiteLayout } from "@/src/share/ui/site-header/SiteLayout"
import "./globals.css"

const vazirmatn = localFont({
  src: "./fonts/Vazirmatn.woff2",
  weight: "100 900",
  display: "swap",
})

export const metadata = { title: "مروین" }
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fa" dir="rtl">
      <body className={vazirmatn.className}>
        <SiteLayout footer={<SiteFooter />}>{children}</SiteLayout>
      </body>
    </html>
  )
}
