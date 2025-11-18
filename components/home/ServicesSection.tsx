'use client'

import React from 'react'
import Link from 'next/link'
import { Gauge, Droplet, Cog, ArrowRight } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { motion } from 'framer-motion'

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
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
}

export default function ServicesSection(): React.ReactElement {
  return (
    <section className="relative bg-white py-24 md:py-32">
      {/* Subtle Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000006_1px,transparent_1px),linear-gradient(to_bottom,#00000006_1px,transparent_1px)] bg-[size:80px_80px]" />

      <div className="relative mx-auto w-full max-w-[1400px] px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <div className="mb-4 inline-flex items-center gap-2 border-l-2 border-header-accent bg-gray-50 px-4 py-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-900">
              Nuestros Servicios
            </span>
          </div>
          <h2 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
            16 Servicios Especializados
          </h2>
          <div className="h-0.5 w-24 bg-header-accent" />
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-6 md:grid-cols-3"
        >
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="group relative border border-gray-200 bg-white transition-all hover:border-header-accent hover:shadow-xl"
              >
                {/* Accent Bar */}
                <div className="absolute left-0 top-0 h-1 w-full bg-gray-100 transition-colors group-hover:bg-header-accent" />

                <div className="p-8">
                  {/* Number & Icon */}
                  <div className="mb-6 flex items-center justify-between">
                    <span className="text-6xl font-bold text-gray-100 transition-colors group-hover:text-header-accent/10">
                      {service.number}
                    </span>
                    <div className="flex h-14 w-14 items-center justify-center border border-header-accent/20 bg-header-accent/5">
                      <Icon size={28} className="text-header-accent" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="mb-3 text-xl font-bold text-gray-900">
                    {service.title}
                  </h3>
                  <p className="mb-6 text-sm leading-relaxed text-gray-600">
                    {service.description}
                  </p>

                  {/* Features List */}
                  <ul className="mb-6 space-y-2 border-t border-gray-100 pt-6">
                    {service.features.map((feature, featureIdx) => (
                      <li
                        key={featureIdx}
                        className="flex items-start gap-3 text-sm text-gray-700"
                      >
                        <div className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-header-accent" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Link */}
                  <Link
                    href={service.href}
                    className="group/link inline-flex items-center gap-2 border-b-2 border-transparent text-sm font-semibold uppercase tracking-wider text-header-accent transition-all hover:border-header-accent"
                  >
                    <span>Ver Detalles</span>
                    <ArrowRight
                      size={14}
                      className="transition-transform group-hover/link:translate-x-1"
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
          className="mt-16 border-t border-gray-200 pt-12 text-center"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 border-2 border-header-accent bg-header-accent px-10 py-4 text-sm font-semibold uppercase tracking-wider text-white transition-all hover:bg-header-accent-dark hover:border-header-accent-dark"
          >
            <span>Ver Todos los Servicios</span>
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
