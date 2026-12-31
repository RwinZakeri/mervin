import { Hero } from "./components/hero/Hero"
import { BrandLogos } from "./components/logos/BrandLogos"
import { Gallery } from "./components/gallery/Gallery"
import { ProjectNeeds } from "./components/project-needs/ProjectNeeds"

export default function HomePage() {
  return (
    <Hero>
      <BrandLogos />
      <Gallery />
      <ProjectNeeds />
    </Hero>
  )
}
