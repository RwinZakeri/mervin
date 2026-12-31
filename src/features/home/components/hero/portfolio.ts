type PortfolioEntry = {
  title: string
  height: number
  caption?: string
  panelHeight?: number
}

export const portfolio = {
  vidans: { title: "ویدانس", height: 3755, panelHeight: 541 },
  limoome: { title: "لیمومی", height: 1334, caption: "داشبورد لیمومی" },
  hamyan: { title: "همیان", height: 3638 },
  farmeto: { title: "فارمتو", height: 3639 },
  ayandehsaz: { title: "هوش مصنوعی آینده‌ساز", height: 1616 },
  kayhanex: { title: "صرافی کیهان", height: 553, caption: "بخشی از صفحه" },
  cando: { title: "مرکز نوآوری کندو", height: 5819 },
  khanahouse: { title: "خانه اندیشه‌ورزان", height: 3394 },
  deltadoors: { title: "دلتا دورز", height: 4449 },
  cheleabrisham: { title: "چله ابریشم", height: 4589 },
  mehratra: { title: "مهرآترا", height: 4144 },
  betasa: { title: "بتاسا", height: 2466 },
  tajhiztalarsaman: { title: "تجهیز تالار سامان", height: 1780 },
} satisfies Record<string, PortfolioEntry>

export type PortfolioProject = keyof typeof portfolio
export const portfolioIds = Object.keys(portfolio) as PortfolioProject[]

export function isPortfolioProject(id: string): id is PortfolioProject {
  return Object.hasOwn(portfolio, id)
}

export function portfolioImage(id: PortfolioProject) {
  const { title, height, caption, panelHeight }: PortfolioEntry = portfolio[id]
  return {
    title,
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
