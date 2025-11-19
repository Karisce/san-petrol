'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Cog, Droplet, Gauge } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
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
  icon: LucideIcon
  href: string
  features: string[]
  number: string
}

const services: Service[] = [
  {
    number: '01',
    title: 'Servicios de Pozo',
    description: 'Operaciones especializadas con tecnología de vanguardia para pozos petroleros',
    icon: Gauge,
    href: '/services',
    features: [
      'Medición de Hidrocarburos',
      'Tubería Flexible (Coiled Tubing)',
      'Línea de Acero (Wireline)',
      'Inducción Mecánica',
      'SCADA - Tiempo Real',
    ],
  },
  {
    number: '02',
    title: 'Bombeo y Estimulación',
    description: 'Servicios de alta presión para optimización y productividad de pozos',
    icon: Droplet,
    href: '/services',
    features: [
      'Bombeos hasta 15,000 psi',
      'Estimulación Química y Ácida',
      'Inyección de Químicos',
      'Flush By (Reacondicionamiento)',
      'Unidades Mezcladoras',
    ],
  },
  {
    number: '03',
    title: 'Equipos Especializados',
    description: 'Renta de equipos y servicios auxiliares para operaciones petroleras',
    icon: Cog,
    href: '/services',
    features: [
      'Transporte de Fluidos',
      'Aceite Caliente (hasta 120°C)',
      'Renta de Tubería y Accesorios',
      'Herramientas de Completación',
      'Rehabilitación de Plantas',
      'Servicios Auxiliares',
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
            Servicios Especializados
          </h2>
          <p className="mx-auto max-w-2xl text-base text-zinc-600 sm:text-lg">
            Soluciones integrales para la industria petrolera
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
            const Icon = service.icon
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

                <div className="p-5 sm:p-6">
                  {/* Icon */}
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-md bg-header-accent/10 sm:mb-4 sm:h-12 sm:w-12">
                    <Icon size={22} className="text-header-accent sm:h-6 sm:w-6" />
                  </div>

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
                    <span>Ver más</span>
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
            <span>Ver Todos los Servicios</span>
            <ArrowRight size={14} className="sm:h-4 sm:w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
