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
    title: 'Evaluación y Diagnóstico',
    description: 'Análisis integral de requerimientos operacionales adaptados a las necesidades específicas de su operación petrolera.',
    icon: Gauge,
  },
  {
    number: '02',
    title: 'Diseño de Solución',
    description: 'Planificación técnica personalizada con selección de equipos certificados, personal calificado y procedimientos operativos seguros.',
    icon: Wrench,
  },
  {
    number: '03',
    title: 'Ejecución Certificada',
    description: 'Implementación con tecnología de vanguardia, cumplimiento de normativas de seguridad industrial y protocolos ISO.',
    icon: Activity,
  },
  {
    number: '04',
    title: 'Entrega de Resultados',
    description: 'Documentación técnica completa, reportes operacionales detallados y garantía de calidad en todos nuestros servicios.',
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
    <section className="section-spacing relative bg-white">
      {/* Minimal texture */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000002_1px,transparent_1px),linear-gradient(to_bottom,#00000002_1px,transparent_1px)] bg-[size:100px_100px]" />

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
            Nuestra Metodología
          </h2>
          <p className="mx-auto max-w-2xl text-base text-zinc-600 sm:text-lg">
            Proceso estandarizado bajo normas ISO para garantizar eficiencia, seguridad y resultados óptimos
          </p>
        </motion.div>

        {/* Process Steps */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-4"
        >
          {steps.map((step, idx) => {
            const Icon = step.icon
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="group relative rounded-sm border border-zinc-200 bg-zinc-50 p-5 transition-all hover:border-zinc-300 hover:shadow-md sm:p-6"
              >
                {/* Top Accent Bar */}
                <div className="absolute left-0 top-0 h-0.5 w-full bg-zinc-200 transition-colors group-hover:bg-header-accent" />

                {/* Number - Smaller */}
                <div className="mb-3 text-3xl font-bold text-zinc-200 sm:mb-4 sm:text-4xl">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-sm bg-zinc-200 sm:mb-4 sm:h-12 sm:w-12">
                  <Icon size={22} className="text-zinc-700 sm:h-6 sm:w-6" />
                </div>

                {/* Content */}
                <h3 className="mb-2 text-lg font-bold text-zinc-900 sm:text-xl">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-600">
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
