// Placeholder only. Replace with MERVIN's confirmed contact number before launch.
export const phone = "09000000000"

export const projects = {
  banking: "سامانه بانکداری ابری",
  alpine: "راهنمای کوهنوردی در آلپ",
  studio: "استودیوی تدوین ویدئو",
  workflow: "سامانه خودکارسازی فرایندها",
  ai: "زیرساخت هوش مصنوعی",
  trips: "برنامه‌ریز سفر",
  notes: "دستیار ثبت جلسات",
  audio: "فروشگاه هدفون",
  metrics: "داشبورد تحلیل داده‌ها",
  forma: "وب‌سایت استودیوی معماری",
}

export type Project = keyof typeof projects
export const projectIds = Object.keys(projects) as Project[]

export const services = [
  "توسعه وب",
  "توسعه اپلیکیشن موبایل",
  "هوش مصنوعی",
  "طراحی رابط و تجربه کاربری",
  "طراحی هویت برند",
  "توسعه نرم‌افزار به‌عنوان سرویس",
  "خودکارسازی فرایندهای کسب‌وکار",
]

export const navigation = {
  services: "خدمات",
  portfolio: "نمونه‌کارها",
  about: "درباره ما",
  search: "جستجو",
  menu: "منو",
}

export type Panel = keyof typeof navigation
