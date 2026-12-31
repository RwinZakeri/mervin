type PortfolioEntry = {
  title: string
  url: string
  height: number
  caption?: string
  panelHeight?: number
}

export const portfolio = {
  vidans: {
    title: "ویدانس",
    url: "https://vidans.com/",
    height: 3755,
    panelHeight: 541,
  },
  limoome: {
    title: "لیمومی",
    url: "https://limoome.darkube.ir/",
    height: 1334,
    caption: "داشبورد لیمومی",
  },
  hamyan: { title: "همیان", url: "https://hamyanapp.com/", height: 3638 },
  farmeto: { title: "فارمتو", url: "https://farmeto.isnode.ir/", height: 3639 },
  ayandehsaz: {
    title: "هوش مصنوعی آینده‌ساز",
    url: "https://aiayandehsaz.org/",
    height: 1616,
  },
  kayhanex: {
    title: "صرافی کیهان",
    url: "https://kayhanex.com/",
    height: 553,
    caption: "بخشی از صفحه",
  },
  cando: {
    title: "مرکز نوآوری کندو",
    url: "https://cando-inno.com/",
    height: 5819,
  },
  khanahouse: {
    title: "خانه اندیشه‌ورزان",
    url: "https://khanahouse.ir/",
    height: 3394,
  },
  deltadoors: {
    title: "دلتا دورز",
    url: "https://deltadoors.com.au/",
    height: 4449,
  },
  cheleabrisham: {
    title: "چله ابریشم",
    url: "https://cheleabrisham.com/",
    height: 4589,
  },
  mehratra: { title: "مهرآترا", url: "https://mehratra.com/", height: 4144 },
  betasa: { title: "بتاسا", url: "https://betasa.ir/", height: 2466 },
  tajhiztalarsaman: {
    title: "تجهیز تالار سامان",
    url: "https://tajhiztalarsaman.com/",
    height: 1780,
  },
} satisfies Record<string, PortfolioEntry>

export type PortfolioProject = keyof typeof portfolio
export const portfolioIds = Object.keys(portfolio) as PortfolioProject[]

export function isPortfolioProject(id: string): id is PortfolioProject {
  return Object.hasOwn(portfolio, id)
}

export function portfolioImage(id: PortfolioProject) {
  const { title, url, height, caption, panelHeight }: PortfolioEntry =
    portfolio[id]
  return {
    title,
    url,
    caption: caption ?? "نمونه‌کار",
    image: { src: `/images/portfolio/${id}.webp`, width: 1000, height },
    panelImage: panelHeight
      ? {
          src: `/images/portfolio/${id}-panel.webp`,
          width: 1000,
          height: panelHeight,
        }
      : undefined,
  }
}
