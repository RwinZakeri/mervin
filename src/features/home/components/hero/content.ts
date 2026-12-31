// Placeholder only. Replace with MERVIN's confirmed contact number before launch.
export const phone = "09000000000"

export const projects = {
  banking: "پلتفرم‌های اختصاصی",
  crm: "پنل‌های مدیریتی و CRM",
  audio: "فروشگاه‌های اینترنتی",
  notes: "هوش مصنوعی",
  mobile: "اپلیکیشن موبایل",
  workflow: "اتوماسیون فرایندها",
  studio: "نرم‌افزارهای SaaS",
  forma: "وب‌سایت‌های شرکتی",
  branding: "طراحی UI/UX و برندینگ",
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
