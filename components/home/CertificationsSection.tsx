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
  'Cumplimiento de los más altos estándares de calidad en todos nuestros servicios petroleros',
  'Seguridad industrial y salud ocupacional como prioridad en cada operación',
  'Protección del medio ambiente mediante prácticas responsables y sustentables',
  'Entrega confiable y oportuna con documentación técnica y certificados de calidad',
  'Innovación continua incorporando tecnología de vanguardia en medición y diagnóstico',
  'Equipo humano altamente capacitado y certificado en estándares internacionales',
]

export default function CertificationsSection(): React.ReactElement {
  return (
    <section className="section-spacing relative bg-gradient-to-br from-gray-50 via-white/50 to-gray-100/30">
      {/* Subtle Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000006_1px,transparent_1px),linear-gradient(to_bottom,#00000006_1px,transparent_1px)] bg-[size:80px_80px]" />

      <div className="container-padding relative">
        <div className="grid gap-8 sm:gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Column - Certifications */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="spacing-sm">
              <div className="spacing-micro inline-flex items-center gap-2 border-l-2 border-header-accent bg-white px-3 py-1.5 sm:px-4 sm:py-2">
                <Shield size={16} className="text-header-accent sm:h-[18px] sm:w-[18px]" />
                <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-900 sm:text-xs">
                  Sistemas Certificados ISO
                </span>
              </div>
              <h2 className="spacing-micro text-3xl font-bold text-gray-900 sm:text-4xl md:text-5xl">
                Calidad Garantizada
              </h2>
              <div className="h-0.5 w-20 bg-header-accent sm:w-24" />
            </div>

            <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
              {certifications.map((cert, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="group relative rounded-lg border border-gray-200 bg-white p-4 transition-all duration-300 hover:border-header-accent hover:shadow-lg sm:p-6"
                >
                  <div className="absolute left-0 top-0 h-1 w-full rounded-tl-lg bg-gray-100 transition-colors group-hover:bg-header-accent" />
                  <div className="mb-1.5 text-base font-bold text-gray-900 sm:mb-2 sm:text-lg">
                    {cert.name}
                  </div>
                  <div className="text-xs text-gray-600 sm:text-sm">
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
              <div className="spacing-micro inline-flex items-center gap-2 border-l-2 border-header-accent bg-white px-3 py-1.5 sm:px-4 sm:py-2">
                <CheckCircle2 size={16} className="text-header-accent sm:h-[18px] sm:w-[18px]" />
                <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-900 sm:text-xs">
                  Compromiso Corporativo
                </span>
              </div>
              <h2 className="spacing-micro text-3xl font-bold text-gray-900 sm:text-4xl md:text-5xl">
                Excelencia Operacional
              </h2>
              <div className="h-0.5 w-20 bg-header-accent sm:w-24" />
            </div>

            <div className="space-y-3 sm:space-y-4">
              {commitments.map((commitment, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-start gap-2.5 sm:gap-3"
                >
                  <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-header-accent/30 bg-header-accent/10 sm:mt-1 sm:h-6 sm:w-6">
                    <CheckCircle2 size={12} className="text-header-accent sm:h-3.5 sm:w-3.5" />
                  </div>
                  <p className="flex-1 text-sm leading-relaxed text-gray-700 sm:text-base">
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
              className="spacing-sm border-l-4 border-header-accent bg-white p-4 shadow-sm sm:p-6"
            >
              <p className="text-xs italic leading-relaxed text-gray-700 sm:text-sm">
                "Nos comprometemos a brindar servicios de excelencia que cumplan con los más altos
                estándares de calidad, seguridad y responsabilidad ambiental. Nuestra misión es ser
                el socio confiable de la industria petrolera mexicana, ofreciendo soluciones integrales
                con tecnología de vanguardia y personal altamente calificado."
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
