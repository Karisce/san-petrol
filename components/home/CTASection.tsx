'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight, Phone, Mail, Shield } from 'lucide-react'
import { motion } from 'framer-motion'

/**
 * CTASection Component
 *
 * Enterprise-grade call-to-action section for SanPetrol
 * Serious, minimal, straight lines
 */

export default function CTASection(): React.ReactElement {
  return (
    <section className="relative overflow-hidden bg-white py-24 md:py-32">
      {/* Subtle Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000006_1px,transparent_1px),linear-gradient(to_bottom,#00000006_1px,transparent_1px)] bg-[size:80px_80px]" />

      <div className="relative mx-auto w-full max-w-[1400px] px-6 md:px-12">
        {/* Main container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative border border-gray-200 bg-gray-50 p-12 shadow-lg md:p-16"
        >
          {/* Top Accent Bar */}
          <div className="absolute left-0 top-0 h-1 w-full bg-header-accent" />

          <div className="relative mx-auto max-w-4xl text-center">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 border-l-2 border-header-accent bg-white px-4 py-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping bg-header-accent opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 bg-header-accent"></span>
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-900">
                Disponibles 24/7 • Respuesta Inmediata
              </span>
            </div>

            {/* Heading */}
            <h2 className="mb-6 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl lg:text-6xl">
              ¿Listo para Optimizar sus{' '}
              <span className="text-header-accent">
                Operaciones Petroleras?
              </span>
            </h2>

            {/* Description */}
            <p className="mb-10 text-lg leading-relaxed text-gray-600 md:text-xl">
              Únase a los principales campos de PEMEX que confían en SanPetrol para servicios
              petroleros de excelencia. Tecnología de vanguardia y personal certificado.
            </p>

            {/* CTA Buttons */}
            <div className="mb-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 border-2 border-header-accent bg-header-accent px-10 py-4 text-sm font-semibold uppercase tracking-wider text-white transition-all hover:bg-header-accent-dark hover:border-header-accent-dark"
              >
                <span>Solicitar Información</span>
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 border-2 border-gray-300 bg-white px-10 py-4 text-sm font-semibold uppercase tracking-wider text-gray-900 transition-all hover:border-gray-900 hover:bg-gray-50"
              >
                <span>Ver Servicios</span>
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Contact Info Cards */}
            <div className="grid gap-6 sm:grid-cols-2">
              <a
                href="tel:+529933534476"
                className="group relative overflow-hidden border border-gray-200 bg-white p-6 transition-all hover:border-header-accent hover:shadow-lg"
              >
                <div className="absolute left-0 top-0 h-full w-1 bg-gray-100 transition-colors group-hover:bg-header-accent" />
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-header-accent/20 bg-header-accent/5 text-header-accent transition-all group-hover:bg-header-accent group-hover:text-white">
                    <Phone size={24} />
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-semibold uppercase tracking-wider text-gray-500">Llámenos</div>
                    <div className="text-lg font-bold text-gray-900">+52 993 353 4476</div>
                  </div>
                </div>
              </a>

              <a
                href="mailto:contacto@sanpetrol.mx"
                className="group relative overflow-hidden border border-gray-200 bg-white p-6 transition-all hover:border-header-accent hover:shadow-lg"
              >
                <div className="absolute left-0 top-0 h-full w-1 bg-gray-100 transition-colors group-hover:bg-header-accent" />
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-header-accent/20 bg-header-accent/5 text-header-accent transition-all group-hover:bg-header-accent group-hover:text-white">
                    <Mail size={24} />
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-semibold uppercase tracking-wider text-gray-500">Escríbanos</div>
                    <div className="text-sm font-bold text-gray-900">contacto@sanpetrol.mx</div>
                  </div>
                </div>
              </a>
            </div>

            {/* Trust indicators */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-6 border-t border-gray-200 pt-8 text-sm font-medium text-gray-600">
              <div className="flex items-center gap-2">
                <Shield size={16} className="text-header-accent" />
                <span>3 Certificaciones ISO</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-1 w-1 bg-header-accent" />
                <span>16 Servicios Especializados</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-1 w-1 bg-header-accent" />
                <span>8+ Campos PEMEX</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
