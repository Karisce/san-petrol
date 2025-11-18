'use client'

import { motion } from 'framer-motion'
import { Activity as _Activity, Zap as _Zap, ArrowRight, Shield } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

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
      ease: "easeOut" as const,
    },
  },
}

export default function HeaderBlock(): React.ReactElement {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-gray-50/30 to-white">
      {/* Noise Texture */}
      <div className="absolute inset-0 opacity-[0.015]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`
      }} />

      {/* Minimal Grid Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:80px_80px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-transparent to-white/80" />
      </div>

      {/* Subtle Accent Lines with Gradient */}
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
              className="mb-6 text-6xl font-bold leading-[1.08] tracking-tight text-gray-900 md:text-7xl"
            >
              Servicios Petroleros
              <br />
              <span className="text-header-accent">de Excelencia</span>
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
              className="mb-12 max-w-xl text-lg leading-relaxed text-gray-600"
            >
              Líderes en servicios petroleros con tecnología avanzada, operaciones seguras y resultados
              comprobados en los campos más importantes de México. Entrega de datos confiables desde
              perforación hasta producción.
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
                { value: '16', label: 'Servicios Especializados', unit: '' },
                { value: '8,200', label: 'Metros Profundidad', unit: 'm' },
                { value: '24/7', label: 'Disponibilidad', unit: '' },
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

          {/* Right: Hero Image */}
          <motion.div
            variants={itemVariants}
            className="relative h-full min-h-[600px]"
          >
            {/* Image Container */}
            <div className="group relative h-full overflow-hidden border-2 border-gray-200 bg-gradient-to-br from-gray-100 via-gray-50 to-gray-100 shadow-2xl shadow-gray-300/50 transition-all duration-500 hover:border-header-accent hover:shadow-3xl hover:shadow-header-accent/10">
              {/* Top Accent Bar */}
              <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-header-accent via-header-accent-dark to-header-accent" />

              {/* Image Placeholder with Overlay */}
              <div className="relative h-full">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-[0.03]" style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`
                }} />

                {/* Placeholder Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center">
                  <Shield size={80} className="mb-6 text-header-accent/20" />
                  <h3 className="mb-3 text-2xl font-bold text-gray-700">Operaciones en Campo</h3>
                  <p className="mb-6 max-w-sm text-sm leading-relaxed text-gray-600">
                    Imagen vertical de equipos SanPetrol en operación
                  </p>
                  <div className="space-y-2 text-xs text-gray-500">
                    <div className="flex items-center gap-2">
                      <div className="h-1 w-1 bg-header-accent" />
                      <span>Coiled Tubing en acción</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-1 w-1 bg-header-accent" />
                      <span>Equipos certificados ISO</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-1 w-1 bg-header-accent" />
                      <span>Personal especializado PEMEX</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Badge Overlay */}
                <div className="absolute bottom-0 left-0 right-0 border-t-2 border-header-accent/20 bg-gradient-to-t from-black/80 to-transparent p-8 backdrop-blur-sm">
                  <div className="flex items-center justify-between text-white">
                    <div>
                      <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-header-accent">
                        Cliente Principal
                      </div>
                      <div className="text-2xl font-bold">PEMEX</div>
                    </div>
                    <div className="text-right">
                      <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-gray-300">
                        Campos Activos
                      </div>
                      <div className="text-2xl font-bold text-header-accent">8+</div>
                    </div>
                  </div>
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
