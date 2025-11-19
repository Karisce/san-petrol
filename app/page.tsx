import { Metadata } from "next"
import DottyWidgetWrapper from "components/embeddable/DottyWidgetWrapper"
import CertificationsSection from "components/home/CertificationsSection"
import CTASection from "components/home/CTASection"
import ProcessSection from "components/home/ProcessSection"
import ServicesSection from "components/home/ServicesSection"
import StatsSection from "components/home/StatsSection"
import HeroSection from "components/zapier/HeroSection"

export const metadata: Metadata = {
  title: "SanPetrol - Soluciones Integrales para la Industria Petrolera",
  description: "Líder en servicios petroleros especializados con +25 años de experiencia. Medición de hidrocarburos, tubería flexible, wireline, bombeo y estimulación. Tecnología de vanguardia y certificaciones ISO vigentes.",
}

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <ServicesSection />
      <StatsSection />
      <ProcessSection />
      <CertificationsSection />
      <CTASection />

      {/* Dotty Widget by Superdot */}
      <DottyWidgetWrapper />
    </main>
  )
}
