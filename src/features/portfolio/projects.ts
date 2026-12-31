import {
  portfolioImage,
  type PortfolioProject,
} from "@/src/features/home/components/hero/portfolio"

export type Screenshot = {
  src: string
  width: number
  height: number
}

export type Project = {
  id: string
  title: string
  caption?: string
  category?: string
  domain: string
  url?: string
  image?: Screenshot
  panelImage?: Screenshot
}

type CatalogEntry =
  | { url: string; existing: PortfolioProject }
  | {
      url: string
      title: string
      screenshot?: { name: string; height: number }
    }

const categories = [
  {
    id: "architecture",
    label: "املاک، ساختمان و معماری",
    entries: [
      {
        url: "https://mafiwood.ir",
        title: "مافی وود",
        screenshot: { name: "mafiwood", height: 2255 },
      },
      { url: "https://deltadoors.com.au", existing: "deltadoors" },
      { url: "https://khanahouse.ir", existing: "khanahouse" },
    ],
  },
  {
    id: "health",
    label: "پزشکی، سلامت و تغذیه",
    entries: [
      {
        url: "https://beaudentt.com",
        title: "بیودنت",
        screenshot: { name: "beaudentt", height: 6005 },
      },
      {
        url: "https://udent.biz",
        title: "یودنت",
        screenshot: { name: "udent", height: 2906 },
      },
      {
        url: "https://atiehfardis.ir",
        title: "آتیه فردیس",
        screenshot: { name: "atiehfardis", height: 2756 },
      },
      {
        url: "https://espinaslab.ir",
        title: "آزمایشگاه اسپیناس",
        screenshot: { name: "espinaslab", height: 3481 },
      },
      { url: "https://drmahdikarami.com", title: "دکتر مهدی کرمی" },
      { url: "https://limoome.darkube.ir", existing: "limoome" },
    ],
  },
  {
    id: "beauty",
    label: "زیبایی و مراقبت پوست",
    entries: [
      {
        url: "https://delvanmehr.com",
        title: "دلوان مهر",
        screenshot: { name: "delvanmehr", height: 1948 },
      },
      {
        url: "https://nurabeauty.ir",
        title: "نورا بیوتی",
        screenshot: { name: "nurabeauty", height: 1572 },
      },
      {
        url: "https://atiyehlaser.com",
        title: "آتیه لیزر",
        screenshot: { name: "atiyehlaser", height: 2855 },
      },
    ],
  },
  {
    id: "ecommerce",
    label: "فروشگاه‌های اینترنتی",
    entries: [
      {
        url: "https://espinastech.com",
        title: "اسپیناس تک",
        screenshot: { name: "espinastech", height: 2619 },
      },
      {
        url: "https://katoonizeus.com",
        title: "کتونی زئوس",
        screenshot: { name: "katoonizeus", height: 2298 },
      },
      {
        url: "https://steelnafis.ir",
        title: "استیل نفیس",
        screenshot: { name: "steelnafis", height: 1259 },
      },
      { url: "https://sandalisharifi.com", title: "صندلی شریفی" },
      {
        url: "https://campkadeh.ir",
        title: "کمپ‌کده",
        screenshot: { name: "campkadeh", height: 2249 },
      },
    ],
  },
  {
    id: "automotive",
    label: "خودرو، حمل‌ونقل و لوازم یدکی",
    entries: [
      {
        url: "https://yadakiorginal.ir",
        title: "یدکی اورجینال",
        screenshot: { name: "yadakiorginal", height: 3512 },
      },
      {
        url: "https://smhkala.com",
        title: "اس‌ام‌اچ کالا",
        screenshot: { name: "smhkala", height: 2706 },
      },
      {
        url: "https://khodrobarmodern.com",
        title: "خودروبر مدرن",
        screenshot: { name: "khodrobarmodern", height: 4827 },
      },
      { url: "https://karshnasebadi.com", title: "کارشناس عبادی" },
      {
        url: "https://yadakinissan.ir",
        title: "یدکی نیسان",
        screenshot: { name: "yadakinissan", height: 2702 },
      },
    ],
  },
  {
    id: "services",
    label: "خدمات منزل و خدمات فنی",
    entries: [
      { url: "https://cheleabrisham.com/contact/", existing: "cheleabrisham" },
      {
        url: "https://keymaster24.com",
        title: "کی مستر ۲۴",
        screenshot: { name: "keymaster24", height: 2907 },
      },
      {
        url: "https://mrmicrofer.com",
        title: "مستر مایکروفر",
        screenshot: { name: "mrmicrofer", height: 4050 },
      },
      {
        url: "https://tamirmobileman.com",
        title: "تعمیر موبایل من",
        screenshot: { name: "tamirmobileman", height: 4189 },
      },
    ],
  },
  {
    id: "industry",
    label: "صنعت، تولید و تجهیزات صنعتی",
    entries: [
      {
        url: "https://malekanpars.com",
        title: "ملکان پارس",
        screenshot: { name: "malekanpars", height: 2335 },
      },
      { url: "https://mehratra.com", existing: "mehratra" },
      { url: "https://betasa.ir", existing: "betasa" },
      {
        url: "https://konakwelding.com",
        title: "کوناک ولدینگ",
        screenshot: { name: "konakwelding", height: 1917 },
      },
      {
        url: "https://asiasanatcool.com",
        title: "آسیا صنعت کول",
        screenshot: { name: "asiasanatcool", height: 4130 },
      },
      {
        url: "https://damabaan.com",
        title: "دمابان",
        screenshot: { name: "damabaan", height: 4585 },
      },
    ],
  },
  {
    id: "events",
    label: "تجهیزات تالار و برگزاری رویداد",
    entries: [
      {
        url: "https://tajhiztalarsahar.com",
        title: "تجهیز تالار سحر",
        screenshot: { name: "tajhiztalarsahar", height: 2529 },
      },
      { url: "https://tajhiztalarsaman.com", existing: "tajhiztalarsaman" },
      {
        url: "https://tajhiztalarasgari.com",
        title: "تجهیز تالار عسگری",
        screenshot: { name: "tajhiztalarasgari", height: 2844 },
      },
      { url: "http://chamehevent.ir", title: "رویداد چامه" },
    ],
  },
  {
    id: "innovation",
    label: "استارتاپ، نوآوری و فضای کار اشتراکی",
    entries: [
      {
        url: "https://icowork.ir",
        title: "آی‌کوورک",
        screenshot: { name: "icowork", height: 3562 },
      },
      { url: "https://cando-inno.com", existing: "cando" },
    ],
  },
  {
    id: "technology",
    label: "فناوری، نرم‌افزار و هوش مصنوعی",
    entries: [
      { url: "https://hamyanapp.com", existing: "hamyan" },
      { url: "https://aiayandehsaz.org", existing: "ayandehsaz" },
      { url: "https://whalert.net", title: "دبلیو اچ آلرت" },
    ],
  },
  {
    id: "media",
    label: "رسانه، اطلاع‌رسانی و ارتباطات",
    entries: [
      { url: "https://iranama.net", title: "ایران‌نما" },
      {
        url: "http://resaanesh.ir",
        title: "رسانش",
        screenshot: { name: "resaanesh", height: 3039 },
      },
    ],
  },
  {
    id: "art",
    label: "هنر و طراحی",
    entries: [
      { url: "https://orta.rastaart.com.au", title: "اورْتا" },
      { url: "https://unique.rastaart.com.au", title: "یونیک" },
    ],
  },
  {
    id: "finance",
    label: "مالی، ارزی و صرافی",
    entries: [{ url: "https://kayhanex.com", existing: "kayhanex" }],
  },
  {
    id: "agriculture",
    label: "کشاورزی و فناوری کشاورزی",
    entries: [{ url: "https://farmeto.isnode.ir", existing: "farmeto" }],
  },
] satisfies { id: string; label: string; entries: CatalogEntry[] }[]

export const portfolioCategories = categories.map(({ id, label }) => ({
  id,
  label,
}))

export const featuredProject: Project = {
  id: "vidans",
  domain: "vidans.com",
  ...portfolioImage("vidans"),
}

export const portfolioProjects: Project[] = [
  featuredProject,
  ...categories.flatMap(({ id: category, entries }) =>
    entries.map((entry): Project => {
      const { url } = entry
      const domain = new URL(url).hostname
      const details = { id: domain, category, domain, url }

      if ("existing" in entry) {
        return { ...details, ...portfolioImage(entry.existing) }
      }

      const { title, screenshot } = entry
      return {
        ...details,
        title,
        image: screenshot && {
          src: `/images/portfolio/${screenshot.name}.webp`,
          width: 1000,
          height: screenshot.height,
        },
      }
    }),
  ),
]
