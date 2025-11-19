'use client'

import { motion } from 'framer-motion'
import { CheckCircle2, Shield } from 'lucide-react'
import React from 'react'

/**
 * CertificationsSection Component
 *
 * Enterprise-grade certifications section for SanPetrol
 * Serious, minimal, straight lines
 */

interface Certification {
  name: string
  description: string
}

const certifications: Certification[] = [
  {
    name: 'ISO 9001:2015',
    description: 'Sistema de Gestión de Calidad',
  },
  {
    name: 'ISO 14001:2015',
    description: 'Sistema de Gestión Ambiental',
  },
  {
    name: 'ISO 45001:2018',
    description: 'Seguridad y Salud en el Trabajo',
  },
]

const commitments: string[] = [
  'Altos estándares de calidad en todos nuestros servicios petroleros',
  'Seguridad y salud ocupacional como prioridad en cada operación',
  'Protección ambiental y cumplimiento de normativas vigentes',
  'Entrega oportuna y confiable de servicios a nuestros clientes',
  'Mejora continua mediante innovación tecnológica',
  'Personal certificado y capacitado en estándares internacionales',
]

export default function CertificationsSection(): React.ReactElement {
  return (
    <section className="section-spacing relative bg-gradient-to-br from-gray-50 via-white/50 to-gray-100/30">
      {/* Subtle Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000006_1px,transparent_1px),linear-gradient(to_bottom,#00000006_1px,transparent_1px)] bg-[size:80px_80px]" />

      <div className="container-padding relative">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Column - Certifications */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="spacing-sm">
              <div className="spacing-micro inline-flex items-center gap-2 border-l-2 border-header-accent bg-white px-4 py-2">
                <Shield size={18} className="text-header-accent" />
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-900">
                  Certificaciones ISO
                </span>
              </div>
              <h2 className="spacing-micro text-4xl font-bold text-gray-900 md:text-5xl">
                Calidad Certificada
              </h2>
              <div className="h-0.5 w-24 bg-header-accent" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {certifications.map((cert, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="group relative rounded-lg border border-gray-200 bg-white p-6 transition-all duration-300 hover:border-header-accent hover:shadow-lg"
                >
                  <div className="absolute left-0 top-0 h-1 w-full rounded-tl-lg bg-gray-100 transition-colors group-hover:bg-header-accent" />
                  <div className="mb-2 text-lg font-bold text-gray-900">
                    {cert.name}
                  </div>
                  <div className="text-sm text-gray-600">
                    {cert.description}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Commitments */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="spacing-sm">
              <div className="spacing-micro inline-flex items-center gap-2 border-l-2 border-header-accent bg-white px-4 py-2">
                <CheckCircle2 size={18} className="text-header-accent" />
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-900">
                  Nuestros Valores
                </span>
              </div>
              <h2 className="spacing-micro text-4xl font-bold text-gray-900 md:text-5xl">
                Compromiso Total
              </h2>
              <div className="h-0.5 w-24 bg-header-accent" />
            </div>

            <div className="space-y-4">
              {commitments.map((commitment, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center border border-header-accent/30 bg-header-accent/10">
                    <CheckCircle2 size={14} className="text-header-accent" />
                  </div>
                  <p className="flex-1 text-base leading-relaxed text-gray-700">
                    {commitment}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Quality Statement */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="spacing-sm border-l-4 border-header-accent bg-white p-6 shadow-sm"
            >
              <p className="text-sm italic leading-relaxed text-gray-700">
                "Garantizamos niveles óptimos de desempeño en servicios petroleros,
                cumpliendo con los más altos estándares de calidad, seguridad y
                responsabilidad ambiental para PEMEX y la industria energética mexicana."
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
