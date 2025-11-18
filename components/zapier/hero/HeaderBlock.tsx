'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight, Shield, Activity, Zap } from 'lucide-react'
import { motion } from 'framer-motion'

/**
 * HeaderBlock Component
 *
 * Enterprise-grade hero section for SanPetrol
 * Serious, minimal, straight lines - Baker Hughes style
 */

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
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

export default function HeaderBlock(): React.ReactElement {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* Minimal Grid Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:80px_80px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white" />
      </div>

      {/* Subtle Accent Lines */}
      <div className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-header-accent/20 to-transparent" />
      <div className="absolute right-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-header-accent/20 to-transparent" />

      <div className="relative mx-auto w-full max-w-[1400px] px-6 py-20 md:px-12 md:py-28 lg:py-36">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-16 lg:grid-cols-[1.2fr_1fr] lg:gap-24"
        >
          {/* Left: Content */}
          <div className="flex flex-col justify-center">
            {/* Badge */}
            <motion.div variants={itemVariants} className="mb-6">
              <div className="inline-flex items-center gap-2 border-l-2 border-header-accent bg-gray-50 px-4 py-2">
                <Shield size={14} className="text-header-accent" />
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-900">
                  ISO 9001 • ISO 45001 • ISO 14001
                </span>
              </div>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={itemVariants}
              className="mb-6 text-5xl font-bold leading-[1.08] tracking-tight text-gray-900 md:text-6xl lg:text-7xl"
            >
              Servicios Petroleros
              <br />
              <span className="text-header-accent">de Excelencia</span>
              <br />
              en México
            </motion.h1>

            {/* Accent Line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mb-6 h-0.5 w-24 origin-left bg-header-accent"
            />

            <motion.p
              variants={itemVariants}
              className="mb-10 max-w-xl text-lg leading-relaxed text-gray-600"
            >
              Medición de hidrocarburos, tubería flexible e inducción mecánica con tecnología de
              vanguardia para campos de PEMEX.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="mb-12 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 border-2 border-header-accent bg-header-accent px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition-all hover:bg-header-accent-dark hover:border-header-accent-dark"
              >
                <span>Solicitar Información</span>
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
              <Link
                href="/services"
                className="group inline-flex items-center justify-center gap-2 border-2 border-gray-300 bg-white px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-gray-900 transition-all hover:border-gray-900 hover:bg-gray-50"
              >
                <span>Ver Servicios</span>
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-8 border-t border-gray-200 pt-8"
            >
              {[
                { value: '16', label: 'Servicios', unit: '' },
                { value: '15,000', label: 'PSI Máximo', unit: '' },
                { value: '3', label: 'Certificaciones ISO', unit: '' },
              ].map((stat, idx) => (
                <div key={idx} className="group">
                  <div className="mb-1 flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-header-accent">
                      {stat.value}
                    </span>
                    <span className="text-sm font-semibold text-gray-400">{stat.unit}</span>
                  </div>
                  <div className="text-xs font-medium uppercase tracking-wider text-gray-500">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Service Highlights */}
          <motion.div variants={itemVariants} className="flex flex-col gap-4">
            {/* Card 1 */}
            <motion.div
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
              className="group relative border border-gray-200 bg-white p-6 transition-all hover:border-header-accent hover:shadow-lg"
            >
              <div className="absolute left-0 top-0 h-full w-1 bg-header-accent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center border border-header-accent/20 bg-header-accent/5">
                  <Activity size={24} className="text-header-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="mb-1 text-lg font-bold text-gray-900">Medición de Hidrocarburos</h3>
                  <p className="mb-3 text-sm text-gray-600">
                    Pruebas de presión y productividad con tecnología avanzada
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Drawdown', 'Build Up', 'Multitasa'].map((tag) => (
                      <span
                        key={tag}
                        className="border border-gray-200 bg-gray-50 px-2 py-1 text-xs font-medium text-gray-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
              className="group relative border border-gray-200 bg-white p-6 transition-all hover:border-header-accent hover:shadow-lg"
            >
              <div className="absolute left-0 top-0 h-full w-1 bg-header-accent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center border border-header-accent/20 bg-header-accent/5">
                  <Zap size={24} className="text-header-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="mb-1 text-lg font-bold text-gray-900">Tubería Flexible</h3>
                  <p className="mb-3 text-sm text-gray-600">
                    Coiled Tubing hasta 8,200m con equipos de última generación
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Limpieza', 'Estimulación', 'Registros'].map((tag) => (
                      <span
                        key={tag}
                        className="border border-gray-200 bg-gray-50 px-2 py-1 text-xs font-medium text-gray-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Certification Badge */}
            <div className="border border-header-accent/20 bg-header-accent/5 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-header-accent">
                    Cliente Principal
                  </div>
                  <div className="text-2xl font-bold text-gray-900">PEMEX</div>
                </div>
                <div className="text-right">
                  <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Campos Activos
                  </div>
                  <div className="text-2xl font-bold text-header-accent">8+</div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Border */}
      <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
    </section>
  )
}
