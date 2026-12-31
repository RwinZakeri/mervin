import type { Metadata } from "next"
import { ContactPage } from "@/src/features/contact/ContactPage"

export const metadata: Metadata = {
  title: "ارتباط با ما | مروین",
  description: "درباره نیازهای کسب‌وکار و پروژهٔ خود با تیم مروین گفت‌وگو کنید.",
}

export default function Page() {
  return <ContactPage />
}
