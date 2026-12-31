import { Hero } from "./components/hero/Hero"
import { BrandLogos } from "./components/logos/BrandLogos"
import { Gallery } from "./components/gallery/Gallery"

export default function HomePage() {
  return (
    <Hero>
      <BrandLogos />
      <Gallery />
    </Hero>
  )
}
