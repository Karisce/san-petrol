import React from 'react'
import { Target } from 'lucide-react'
import { PageHero } from '@/components/common'
import { generateMetadata as genMeta } from '@/lib/metadata'

export const metadata = genMeta({
  title: 'Misión y Visión',
  description: 'Conoce nuestro propósito, valores y objetivos estratégicos que nos guían como líder en inspección y certificación industrial para el sector petrolero en México.',
  path: '/about/mission-vision',
  keywords: ['misión OTC', 'visión OTC', 'valores empresariales', 'objetivos estratégicos'],
})

export default function MissionVisionPage() {
  return (
    <main className="min-h-screen bg-white">
      <PageHero
        badge={{ icon: Target, text: 'Sobre Nosotros' }}
        title={
          <>
            <span className="bg-gradient-to-r from-header-accent to-cyan-600 bg-clip-text text-transparent">
              Misión y Visión
            </span>
          </>
        }
        description="Nuestro propósito y objetivos como organización"
        primaryAction={{ label: 'Contactar', href: '/contact' }}
        secondaryAction={{ label: 'Ver Servicios', href: '/services' }}
      />

      {/* Mission Section */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto w-full max-w-7xl px-6 md:px-8">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 text-center">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-header-accent/10">
                <Target className="h-8 w-8 text-header-accent" />
              </div>
              <h2 className="mb-4 text-3xl font-bold text-header-text md:text-4xl">
                Nuestra Misión
              </h2>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-8 md:p-12">
              <p className="text-lg leading-relaxed text-header-text-secondary">
                Proveer servicios de inspección, certificación y capacitación de clase mundial para la industria petrolera, garantizando los más altos estándares de seguridad, calidad y cumplimiento normativo. Nos comprometemos a proteger vidas, activos y el medio ambiente a través de la excelencia técnica y la innovación continua.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="mx-auto w-full max-w-7xl px-6 md:px-8">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold text-header-text md:text-4xl">
                Nuestra Visión
              </h2>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-8 md:p-12">
              <p className="text-lg leading-relaxed text-header-text-secondary">
                Ser reconocidos como el proveedor líder de servicios de inspección y certificación en el sector energético mexicano, expandiendo nuestra presencia nacional e internacional. Aspiramos a ser el socio de confianza preferido por las principales empresas petroleras, manteniendo el más alto nivel de integridad profesional y responsabilidad social.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto w-full max-w-7xl px-6 md:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-header-text md:text-4xl">
              Nuestros Valores
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-header-text-secondary">
              Los principios que guían nuestras acciones y decisiones diarias
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: 'Seguridad',
                description: 'La seguridad es nuestra prioridad número uno en cada proyecto y operación.',
              },
              {
                title: 'Excelencia',
                description: 'Nos esforzamos por superar las expectativas en cada servicio que ofrecemos.',
              },
              {
                title: 'Integridad',
                description: 'Actuamos con honestidad, transparencia y responsabilidad en todo momento.',
              },
              {
                title: 'Innovación',
                description: 'Adoptamos nuevas tecnologías y mejores prácticas continuamente.',
              },
              {
                title: 'Compromiso',
                description: 'Nos dedicamos completamente al éxito de nuestros clientes y proyectos.',
              },
              {
                title: 'Sostenibilidad',
                description: 'Protegemos el medio ambiente y contribuimos al desarrollo sostenible.',
              },
            ].map((value, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:border-header-accent hover:shadow-lg"
              >
                <h3 className="mb-3 text-xl font-semibold text-header-text">{value.title}</h3>
                <p className="text-sm leading-relaxed text-header-text-secondary">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
