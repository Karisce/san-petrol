import { Metadata } from "next"
import CertificationsSection from "components/home/CertificationsSection"
import CTASection from "components/home/CTASection"
import ProcessSection from "components/home/ProcessSection"
import ServicesSection from "components/home/ServicesSection"
import StatsSection from "components/home/StatsSection"
import HeroSection from "components/zapier/HeroSection"
import DottyWidgetWrapper from "components/embeddable/DottyWidgetWrapper"

export const metadata: Metadata = {
  title: "SanPetrol - Servicios Petroleros de Excelencia en México",
  description: "Líderes en servicios petroleros: medición de hidrocarburos, tubería flexible, inducción mecánica, bombeos y más. Tecnología de vanguardia para campos de PEMEX.",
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
