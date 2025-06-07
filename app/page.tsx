import { Hero } from "@/components/hero"
import { FeaturedCars } from "@/components/featured-cars"
import { PopularBrands } from "@/components/popular-brands"
import { NewsSection } from "@/components/news-section"
import { ServicesSection } from "@/components/services-section"
import { StatsSection } from "@/components/stats-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { ContactPopup } from "@/components/contact-popup"

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      <Hero />
      <StatsSection />
      <FeaturedCars />
      <PopularBrands />
      <ServicesSection />
      <TestimonialsSection />
      <NewsSection />
      <ContactPopup />
    </div>
  )
}
