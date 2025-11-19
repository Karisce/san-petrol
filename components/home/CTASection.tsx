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
          className="relative rounded-xl border border-gray-200 bg-gray-50 p-6 shadow-lg sm:p-8 md:p-12 lg:p-16"
        >
          {/* Top Accent Bar */}
          <div className="absolute left-0 top-0 h-1 w-full rounded-tl-xl bg-header-accent" />

          <div className="relative mx-auto max-w-4xl text-center">
            {/* Badge */}
            <div className="spacing-sm inline-flex items-center gap-2 border-l-2 border-header-accent bg-white px-3 py-1.5 sm:px-4 sm:py-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping bg-header-accent opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 bg-header-accent"></span>
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-900 sm:text-xs">
                Soporte Técnico 24/7 • Respuesta Garantizada
              </span>
            </div>

            {/* Heading */}
            <h2 className="spacing-sm text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
              Líder Confiable en{' '}
              <span className="text-header-accent">
                Servicios Petroleros
              </span>
            </h2>

            {/* Description */}
            <p className="spacing-md text-sm leading-relaxed text-gray-600 sm:text-base md:text-lg lg:text-xl">
              Más de 25 años brindando soluciones especializadas a la industria petrolera.
              Tecnología de vanguardia, personal certificado ISO y compromiso con la excelencia operacional.
            </p>

            {/* CTA Buttons */}
            <div className="spacing-md flex flex-col items-center justify-center gap-2.5 sm:flex-row sm:gap-3">
              <Link
                href="/contact"
                className="btn-primary group w-full min-h-[48px] sm:w-auto"
              >
                <span>Solicitar Cotización</span>
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1 sm:h-4 sm:w-4" />
              </Link>
              <Link
                href="/services"
                className="btn-secondary group w-full min-h-[48px] sm:w-auto"
              >
                <span>Portafolio de Servicios</span>
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1 sm:h-4 sm:w-4" />
              </Link>
            </div>

            {/* Contact Info Cards */}
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
              <a
                href="tel:+529933534476"
                className="group relative min-h-[80px] overflow-hidden rounded-lg border border-gray-200 bg-white p-4 transition-all hover:border-header-accent hover:shadow-lg sm:p-6"
              >
                <div className="absolute left-0 top-0 h-full w-1 rounded-l-lg bg-gray-100 transition-colors group-hover:bg-header-accent" />
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-header-accent/20 bg-header-accent/5 text-header-accent transition-all group-hover:bg-header-accent group-hover:text-white sm:h-14 sm:w-14">
                    <Phone size={20} className="sm:h-6 sm:w-6" />
                  </div>
                  <div className="min-w-0 text-left">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 sm:text-xs">Contacto Directo</div>
                    <div className="text-base font-bold text-gray-900 sm:text-lg">+52 993 353 4476</div>
                  </div>
                </div>
              </a>

              <a
                href="mailto:contacto@sanpetrol.mx"
                className="group relative min-h-[80px] overflow-hidden rounded-lg border border-gray-200 bg-white p-4 transition-all hover:border-header-accent hover:shadow-lg sm:p-6"
              >
                <div className="absolute left-0 top-0 h-full w-1 rounded-l-lg bg-gray-100 transition-colors group-hover:bg-header-accent" />
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-header-accent/20 bg-header-accent/5 text-header-accent transition-all group-hover:bg-header-accent group-hover:text-white sm:h-14 sm:w-14">
                    <Mail size={20} className="sm:h-6 sm:w-6" />
                  </div>
                  <div className="min-w-0 text-left">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 sm:text-xs">Correo Corporativo</div>
                    <div className="truncate text-xs font-bold text-gray-900 sm:text-sm">contacto@sanpetrol.mx</div>
                  </div>
                </div>
              </a>
            </div>

            {/* Trust indicators */}
            <div className="spacing-md flex flex-wrap items-center justify-center gap-4 border-t border-gray-200 pt-6 text-xs font-medium text-gray-600 sm:gap-6 sm:pt-8 sm:text-sm">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <Shield size={14} className="shrink-0 text-header-accent sm:h-4 sm:w-4" />
                <span className="whitespace-nowrap">Certificaciones ISO Vigentes</span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <div className="h-1 w-1 shrink-0 bg-header-accent" />
                <span className="whitespace-nowrap">16 Servicios Especializados</span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <div className="h-1 w-1 shrink-0 bg-header-accent" />
                <span className="whitespace-nowrap">25+ Años de Experiencia</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
