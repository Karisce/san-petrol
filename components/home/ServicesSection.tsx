'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Camera } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

/**
 * ServicesSection Component
 *
 * Enterprise-grade services showcase - Serious, minimal, straight lines
 */

interface Service {
  title: string
  description: string
  iconSrc?: string
  imageSrc?: string
  href: string
  features: string[]
  number: string
}

const services: Service[] = [
  {
    number: '01',
    title: 'Servicios de Pozo',
    description: 'Medición, diagnóstico e intervención de pozos con tecnología de vanguardia y equipos certificados bajo estándares internacionales',
    imageSrc: '/images/wt-1.png',
    href: '/services',
    features: [
      'Medición de Pozos con Equipos de Precisión',
      'Tubería Flexible (Coiled Tubing) hasta 8,200 m',
      'Línea de Acero (Slickline) Certificada',
      'Inducción Mecánica y Swabbing Especializado',
      'Adquisición de Datos en Tiempo Real (SCADA)',
    ],
  },
  {
    number: '02',
    title: 'Bombeo y Estimulación',
    description: 'Soluciones de alta presión para incrementar la producción mediante estimulación química, ácida y servicios de inyección especializados',
    imageSrc: '/images/bombeo.jpg',
    href: '/services',
    features: [
      'Bombeos de Alta Presión hasta 15,000 psi',
      'Estimulación Química y Ácida de Pozos',
      'Inyección de Químicos Controlada',
      'Servicios de Flush By',
      'Unidades de Mezclado Especializadas',
    ],
  },
  {
    number: '03',
    title: 'Equipos y Servicios Auxiliares',
    description: 'Portafolio completo de equipos especializados y servicios complementarios desde medición hasta rehabilitación de plantas petroleras',
    imageSrc: '/images/wt-2.png',
    href: '/services',
    features: [
      'Transporte Especializado de Fluidos',
      'Aceite Caliente (hasta 120°C)',
      'Renta de Tubería y Accesorios',
      'Herramientas de Completación',
      'Rehabilitación de Plantas Petroleras',
      'Servicios Auxiliares Integrales',
    ],
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
}

export default function ServicesSection(): React.ReactElement {
  return (
    <section className="section-spacing relative bg-zinc-50">
      {/* Minimal texture */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000003_1px,transparent_1px),linear-gradient(to_bottom,#00000003_1px,transparent_1px)] bg-[size:80px_80px]" />

      <div className="container-padding relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-header text-center"
        >
          <h2 className="spacing-micro text-3xl font-bold text-zinc-900 sm:text-4xl md:text-5xl">
            Servicios Petroleros Especializados
          </h2>
          <p className="mx-auto max-w-2xl text-base text-zinc-600 sm:text-lg">
            Soluciones integrales con tecnología de vanguardia y personal altamente calificado para la industria del petróleo y gas
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service, idx) => {
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="group relative rounded-sm border border-zinc-200 bg-white transition-all hover:border-zinc-300 hover:shadow-lg"
              >
                {/* Accent Bar */}
                <div className="absolute left-0 top-0 h-0.5 w-full bg-zinc-200 transition-colors group-hover:bg-header-accent" />

                {/* Service Image or Icon */}
                <div className="flex h-48 items-center justify-center bg-zinc-100 overflow-hidden">
                  {service.imageSrc ? (
                    <Image
                      src={service.imageSrc}
                      alt={service.title}
                      width={800}
                      height={600}
                      className="h-full w-full object-cover transition-all"
                    />
                  ) : (
                    <Image
                      src={service.iconSrc!}
                      alt={service.title}
                      width={160}
                      height={160}
                      className="object-contain transition-all"
                      style={{ filter: 'invert(60%) sepia(85%) saturate(3500%) hue-rotate(160deg) brightness(95%) contrast(110%) drop-shadow(0 0 0.3px rgba(0,188,212,0.6))' }}
                    />
                  )}
                </div>

                <div className="p-5 sm:p-6">
                  {/* Content */}
                  <h3 className="mb-2 text-lg font-bold text-zinc-900 sm:text-xl">
                    {service.title}
                  </h3>
                  <p className="mb-3 text-sm leading-relaxed text-zinc-600 sm:mb-4">
                    {service.description}
                  </p>

                  {/* Features List - Simplified */}
                  <ul className="mb-3 space-y-1.5 sm:mb-4">
                    {service.features.slice(0, 4).map((feature, featureIdx) => (
                      <li
                        key={featureIdx}
                        className="flex items-start gap-2 text-xs text-zinc-600 sm:text-sm"
                      >
                        <div className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-400" />
                        <span className="leading-snug">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Link */}
                  <Link
                    href={service.href}
                    className="group/link inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-header-accent transition-all hover:gap-2 sm:text-sm"
                  >
                    <span>Conocer más</span>
                    <ArrowRight
                      size={12}
                      className="transition-transform group-hover/link:translate-x-1 sm:h-3 sm:w-3"
                    />
                  </Link>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 text-center sm:mt-12"
        >
          <Link
            href="/services"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-sm border-2 border-header-accent bg-white px-6 py-3 text-xs font-semibold uppercase tracking-wider text-header-accent transition-all hover:bg-header-accent hover:text-white sm:px-8 sm:text-sm"
          >
            <span>Explorar Portafolio Completo</span>
            <ArrowRight size={14} className="sm:h-4 sm:w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
