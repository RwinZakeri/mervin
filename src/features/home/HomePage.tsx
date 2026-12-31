import { Hero } from "./components/hero/Hero"
import { BrandLogos } from "./components/logos/BrandLogos"
import { Gallery } from "./components/gallery/Gallery"
import { ProjectNeeds } from "./components/project-needs/ProjectNeeds"
import { Globe } from "./components/globe/Globe"

export default function HomePage() {
  return (
    <Hero>
      <BrandLogos />
      <Gallery />
      <ProjectNeeds />
      <Globe />
    </Hero>
  )
}
