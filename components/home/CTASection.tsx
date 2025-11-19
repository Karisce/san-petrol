'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Mail, Phone, Shield } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

/**
 * CTASection Component
 *
 * Enterprise-grade call-to-action section for SanPetrol
 * Serious, minimal, straight lines
 */

export default function CTASection(): React.ReactElement {
  return (
    <section className="section-spacing relative overflow-hidden bg-gradient-to-b from-white via-gray-50/30 to-white">
      {/* Subtle Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000006_1px,transparent_1px),linear-gradient(to_bottom,#00000006_1px,transparent_1px)] bg-[size:80px_80px]" />

      <div className="container-padding relative">
        {/* Main container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-xl border border-gray-200 bg-gray-50 p-12 shadow-lg md:p-16"
        >
          {/* Top Accent Bar */}
          <div className="absolute left-0 top-0 h-1 w-full rounded-tl-xl bg-header-accent" />

          <div className="relative mx-auto max-w-4xl text-center">
            {/* Badge */}
            <div className="spacing-sm inline-flex items-center gap-2 border-l-2 border-header-accent bg-white px-4 py-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping bg-header-accent opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 bg-header-accent"></span>
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-900">
                Disponibles 24/7 • Respuesta Inmediata
              </span>
            </div>

            {/* Heading */}
            <h2 className="spacing-sm text-4xl font-bold tracking-tight text-gray-900 md:text-5xl lg:text-6xl">
              ¿Listo para Optimizar sus{' '}
              <span className="text-header-accent">
                Operaciones Petroleras?
              </span>
            </h2>

            {/* Description */}
            <p className="spacing-md text-lg leading-relaxed text-gray-600 md:text-xl">
              Únase a los principales campos de PEMEX que confían en SanPetrol para servicios
              petroleros de excelencia. Tecnología de vanguardia y personal certificado.
            </p>

            {/* CTA Buttons */}
            <div className="spacing-md flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="btn-primary group"
              >
                <span>Solicitar Información</span>
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/services"
                className="btn-secondary group"
              >
                <span>Ver Servicios</span>
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Contact Info Cards */}
            <div className="grid gap-6 sm:grid-cols-2">
              <a
                href="tel:+529933534476"
                className="group relative overflow-hidden rounded-lg border border-gray-200 bg-white p-6 transition-all hover:border-header-accent hover:shadow-lg"
              >
                <div className="absolute left-0 top-0 h-full w-1 rounded-l-lg bg-gray-100 transition-colors group-hover:bg-header-accent" />
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md border border-header-accent/20 bg-header-accent/5 text-header-accent transition-all group-hover:bg-header-accent group-hover:text-white">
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
                className="group relative overflow-hidden rounded-lg border border-gray-200 bg-white p-6 transition-all hover:border-header-accent hover:shadow-lg"
              >
                <div className="absolute left-0 top-0 h-full w-1 rounded-l-lg bg-gray-100 transition-colors group-hover:bg-header-accent" />
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md border border-header-accent/20 bg-header-accent/5 text-header-accent transition-all group-hover:bg-header-accent group-hover:text-white">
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
            <div className="spacing-md flex flex-wrap items-center justify-center gap-6 border-t border-gray-200 pt-8 text-sm font-medium text-gray-600">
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
