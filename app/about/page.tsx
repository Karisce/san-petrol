import React from 'react'
import Link from 'next/link'
import { BookOpen, Shield, Building2, Sparkles, TrendingUp } from 'lucide-react'
import ProcessSection from '@/components/home/ProcessSection'
import CertificationsSection from '@/components/home/CertificationsSection'

export const metadata = {
  title: 'Acerca de Nosotros | OTC Petroleum',
  description: 'Conoce nuestra misión, visión y compromiso con la excelencia',
}

const aboutLinks = [
  {
    title: 'Misión y Visión',
    description: 'Nuestro propósito y objetivos',
    href: '/about/mission-vision',
    icon: BookOpen,
  },
  {
    title: 'Política de Calidad',
    description: 'Compromiso con la excelencia',
    href: '/about/quality-policy',
    icon: Shield,
  },
  {
    title: 'Ubicaciones',
    description: 'Oficinas y centros de servicio',
    href: '/about/locations',
    icon: Building2,
  },
  {
    title: 'Seguridad y Salud',
    description: 'Cero incidentes, cultura de prevención',
    href: '/about/safety-health',
    icon: Shield,
  },
  {
    title: 'Medio Ambiente',
    description: 'Protección ambiental y sostenibilidad',
    href: '/about/environment',
    icon: Sparkles,
  },
  {
    title: 'Mejora Continua',
    description: 'Perfeccionamiento constante de servicios',
    href: '/about/continuous-improvement',
    icon: TrendingUp,
  },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="relative overflow-hidden bg-white">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]" />
        <div className="absolute right-0 top-0 h-[500px] w-[500px] bg-gradient-to-br from-header-accent/5 to-transparent blur-3xl" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-header-text md:text-5xl lg:text-6xl">
              Acerca de{' '}
              <span className="bg-gradient-to-r from-header-accent to-cyan-600 bg-clip-text text-transparent">
                OTC Petroleum
              </span>
            </h1>
            <p className="text-lg text-header-text-secondary md:text-xl">
              Más de 15 años de experiencia garantizando la seguridad y cumplimiento normativo en la industria
            </p>
          </div>
        </div>
      </section>

      <section className="bg-header-bg py-16 md:py-24">
        <div className="mx-auto w-full max-w-7xl px-6 md:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {aboutLinks.map((link, idx) => {
              const Icon = link.icon
              return (
                <Link
                  key={idx}
                  href={link.href}
                  className="group relative overflow-hidden rounded-2xl border border-header-border bg-white p-8 transition-all duration-300 hover:border-header-accent hover:shadow-xl"
                >
                  <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br from-header-accent/10 to-transparent blur-2xl transition-all group-hover:from-header-accent/20" />

                  <div className="relative">
                    <div className="mb-4 inline-block rounded-lg bg-gradient-to-br from-teal-100 to-teal-50 p-3">
                      <Icon size={28} className="text-header-accent" />
                    </div>

                    <h3 className="mb-3 text-xl font-bold text-header-text">
                      {link.title}
                    </h3>

                    <p className="text-base leading-relaxed text-header-text-secondary">
                      {link.description}
                    </p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <ProcessSection />
      <CertificationsSection />
    </main>
  )
}
