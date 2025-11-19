import React from 'react'
import Image from 'next/image'
import { CardGrid, FeatureCard, PageHero } from '@/components/common'
import { generateMetadata as genMeta } from '@/lib/metadata'

export const metadata = genMeta({
  title: 'Servicios Petroleros Especializados',
  description: '16 servicios especializados para la industria petrolera: medición de hidrocarburos, tubería flexible, inducción mecánica, bombeos, estimulación y más. Tecnología de vanguardia para campos de PEMEX.',
  path: '/services',
  keywords: [
    'servicios petroleros',
    'medición de hidrocarburos',
    'tubería flexible',
    'coiled tubing',
    'wireline',
    'inducción mecánica',
    'estimulación de pozos',
    'PEMEX',
  ],
})

const services = [
  {
    title: 'Medición de Hidrocarburos',
    description: 'Pruebas de presión, productividad y separación trifásica con tecnología avanzada',
    href: '/services/hydrocarbon-measurement',
    iconSrc: '/iconos/medicion-de-hidrocarburos.png',
    features: ['Drawdown & Build Up', 'Pruebas multitasa', 'Separación trifásica'],
  },
  {
    title: 'Tubería Flexible (Coiled Tubing)',
    description: 'Operaciones hasta 8,200m con software Cerberus/Orion para limpieza y estimulación',
    href: '/services/coiled-tubing',
    iconSrc: '/iconos/tuberia-flexible.png',
    features: ['Limpieza y calibración', 'Estimulación química', 'Registros PLT/RST'],
  },
  {
    title: 'Inducción Mecánica',
    description: 'Acondicionamiento y limpieza mecánica con unidades de última generación',
    href: '/services/mechanical-induction',
    iconSrc: '/iconos/induccion-mecanica.png',
    features: ['Limpieza mecánica', 'Retiro de obstrucciones', 'Operaciones especiales'],
  },
  {
    title: 'Línea de Acero (Wireline)',
    description: 'Registros y pruebas con equipos International Maxxforce - NOV',
    href: '/services/wireline',
    iconSrc: '/iconos/linea-de-acero.png',
    features: ['RPFC/RPFF', 'PLT memoria', 'Operaciones mecánicas'],
  },
  {
    title: 'Bombeos Diversos',
    description: 'Equipos hasta 15,000 psi para pruebas FIT, LOT y estimulaciones',
    href: '/services/pumping-services',
    iconSrc: '/iconos/bombeos-diversos.png',
    features: ['Bombas Triplex/Quintuplex', 'Hasta 15,000 psi', 'Early Production'],
  },
  {
    title: 'Estimulación a Pozos',
    description: 'Productos químicos especializados: ácidos, solventes y dispersantes',
    href: '/services/well-stimulation',
    iconSrc: '/iconos/inyeccion-de-quimicos.png',
    features: ['Ácidos pH 1-14', 'Fluidos espumados', 'Alta miscibilidad'],
  },
  {
    title: 'Inyección de Químicos',
    description: 'Control de corrosión, incrustaciones e hidratos para pozos petroleros',
    href: '/services/chemical-injection',
    iconSrc: '/iconos/inyeccion-de-quimicos.png',
    features: ['Antiespumante', 'Inhibidores H₂S', 'Control de corrosión'],
  },
  {
    title: 'Flush By',
    description: 'Reacondicionamiento de pozos con operaciones hasta 3,000 psi',
    href: '/services/flush-by',
    iconSrc: '/iconos/bombeos-diversos.png',
    features: ['Circulación de fluidos', 'Winches 70,000 lbs', 'Bombas Bowie'],
  },
  {
    title: 'Unidades Mezcladoras',
    description: 'Bulk (20 ton) y Batch Mixer (100 bbl) para cementación y estimulación',
    href: '/services/mixing-units',
    iconSrc: '/iconos/bombeos-diversos.png',
    features: ['Bulk de cemento', 'Batch Mixer 100 bbl', 'Hasta 5,000 psi'],
  },
  {
    title: 'SCADA - Tiempo Real',
    description: 'Adquisición de datos precisa con PLC Honeywell AGA3 y HMI Ifix',
    href: '/services/scada',
    iconSrc: '/iconos/adquisicion-de-datos.png',
    features: ['Hart 4-20', 'Modbus RS485', 'Compatible Endress+Hauser'],
  },
  {
    title: 'Transporte de Fluidos',
    description: 'Unidades de 20-30 m³ para agua, aceite y químicos',
    href: '/services/fluid-transport',
    iconSrc: '/iconos/transporte-de-fluidos.png',
    features: ['Capacidad 20-30 m³', 'Compresor 5-30 HP', 'Multi-fluidos'],
  },
  {
    title: 'Aceite Caliente',
    description: 'Calentamiento de fluidos hasta 120°C para limpieza de parafinas',
    href: '/services/hot-oil',
    iconSrc: '/iconos/transporte-de-fluidos.png',
    features: ['Hasta 120°C', 'Tanques 10-12 m³', 'Bombas centrífugas'],
  },
  {
    title: 'Renta de Tubería',
    description: 'Tubería y accesorios de 2" a 6" con presiones hasta 15,000 psi',
    href: '/services/pipe-rental',
    iconSrc: '/iconos/renta-de-tuberia-y-accesorios.png',
    features: ['Figuras 1502/206/602', 'Diámetros 2"-6"', 'Hasta 15,000 psi'],
  },
  {
    title: 'Herramientas de Completación',
    description: 'Empacadores, camisas deslizables y mandriles para terminación',
    href: '/services/completion-tools',
    iconSrc: '/iconos/herramientas-de-terminacion-de-pozos.png',
    features: ['Empacadores PCS5/PCS8', 'Camisas deslizables', 'Mandriles excéntricos'],
  },
  {
    title: 'Rehabilitación de Plantas',
    description: 'Inspección, equilibrio químico y mantenimiento de plantas de tratamiento',
    href: '/services/plant-rehabilitation',
    iconSrc: '/iconos/rehabilitacion-de-plantas-de-tratamiento.png',
    features: ['Equilibrio químico', 'Cumplimiento normativo', 'Eficiencia energética'],
  },
  {
    title: 'Servicios Auxiliares',
    description: 'Frac tanks, plantas eléctricas, torres de iluminación y más',
    href: '/services/auxiliary-services',
    iconSrc: '/iconos/transporte-de-fluidos.png',
    features: ['Frac tanks', 'Plantas eléctricas', 'Torres de iluminación'],
  },
]

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white">
      <PageHero
        title={
          <>
            16 Servicios{' '}
            <span className="bg-gradient-to-r from-header-accent to-cyan-600 bg-clip-text text-transparent">
              Especializados
            </span>
          </>
        }
        description="Servicios petroleros integrales con tecnología de vanguardia y personal certificado ISO 9001, 45001 y 14001 para campos de PEMEX"
        primaryAction={{ label: 'Solicitar Información', href: '/contact' }}
        secondaryAction={{ label: 'Ver Certificaciones', href: '/about/certifications' }}
      />

      <section className="bg-header-bg py-16 md:py-24">
        <div className="mx-auto w-full max-w-7xl px-6 md:px-8">
          <CardGrid columns={{ md: 2, lg: 3 }}>
            {services.map((service, idx) => (
              <FeatureCard
                key={idx}
                iconSrc={service.iconSrc}
                title={service.title}
                description={service.description}
                href={service.href}
                features={service.features}
              />
            ))}
          </CardGrid>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-header-accent to-cyan-700 py-16 md:py-24">
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,.05)_50%,transparent_75%,transparent_100%)] bg-[length:250px_250px]" />
        <div className="relative mx-auto w-full max-w-7xl px-6 text-center md:px-8">
          <h2 className="mb-6 text-3xl font-bold text-white md:text-4xl">
            ¿Necesitas un servicio petrolero especializado?
          </h2>
          <p className="mb-8 text-lg text-white/90">
            Nuestro equipo certificado está listo para apoyar tus operaciones en campos de PEMEX
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-base font-semibold text-header-accent transition-all hover:bg-gray-50 hover:shadow-lg"
            >
              Solicitar Información
            </a>
            <a
              href="tel:+529933534476"
              className="inline-flex items-center justify-center rounded-full border-2 border-white bg-transparent px-8 py-4 text-base font-semibold text-white transition-all hover:bg-white/10"
            >
              Llamar: +52 993 353 4476
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
