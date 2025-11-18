'use client'

import { motion } from 'framer-motion'
import { Activity, CheckCircle2, Gauge, Wrench } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import React from 'react'

/**
 * ProcessSection Component
 *
 * Enterprise-grade process section for SanPetrol
 * Serious, minimal, straight lines
 */

interface ProcessStep {
  number: string
  title: string
  description: string
  icon: LucideIcon
}

const steps: ProcessStep[] = [
  {
    number: '01',
    title: 'Consultoría',
    description: 'Análisis de necesidades operacionales y requerimientos técnicos para sus campos petroleros.',
    icon: Gauge,
  },
  {
    number: '02',
    title: 'Planificación',
    description: 'Diseño de solución técnica con equipos especializados y personal certificado.',
    icon: Wrench,
  },
  {
    number: '03',
    title: 'Ejecución',
    description: 'Implementación de servicios con tecnología de vanguardia y protocolos de seguridad ISO.',
    icon: Activity,
  },
  {
    number: '04',
    title: 'Validación',
    description: 'Entrega de reportes técnicos, documentación y garantía de resultados óptimos.',
    icon: CheckCircle2,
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
    },
  },
}

export default function ProcessSection(): React.ReactElement {
  return (
    <section className="section-spacing relative bg-gradient-to-b from-gray-50/30 via-white to-gray-50/30">
      {/* Subtle Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000006_1px,transparent_1px),linear-gradient(to_bottom,#00000006_1px,transparent_1px)] bg-[size:80px_80px]" />

      <div className="container-padding relative">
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
              Nuestro Proceso
            </span>
          </div>
          <h2 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
            Metodología de Trabajo
          </h2>
          <div className="h-0.5 w-24 bg-header-accent" />
        </motion.div>

        {/* Process Steps */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
        >
          {steps.map((step, idx) => {
            const Icon = step.icon
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="group relative border border-gray-200 bg-white p-8 transition-all hover:border-header-accent hover:shadow-xl"
              >
                {/* Top Accent Bar */}
                <div className="absolute left-0 top-0 h-1 w-full bg-gray-100 transition-colors group-hover:bg-header-accent" />

                {/* Number */}
                <div className="mb-6 text-6xl font-bold text-gray-100 transition-colors group-hover:text-header-accent/10">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="mb-6 flex h-14 w-14 items-center justify-center border border-header-accent/20 bg-header-accent/5">
                  <Icon size={28} className="text-header-accent" />
                </div>

                {/* Content */}
                <h3 className="mb-3 text-xl font-bold text-gray-900">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-600">
                  {step.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
