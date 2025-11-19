'use client'

import { motion } from 'framer-motion'
import { Building2, Sparkles } from 'lucide-react'
import React from 'react'

/**
 * TrustedByCarousel Component
 *
 * Premium carousel displaying PEMEX fields that trust SanPetrol
 * with smooth animations and modern design
 */

interface Client {
  name: string
  displayName: string
  type: string
}

const pemexClients: Client[] = [
  {
    name: 'samaria-luna',
    displayName: 'Samaria-Luna',
    type: 'Campo',
  },
  {
    name: 'bellota-jujo',
    displayName: 'Bellota-Jujo',
    type: 'Campo',
  },
  {
    name: 'macuspana',
    displayName: 'Macuspana-Muspac',
    type: 'Campo',
  },
  {
    name: 'activo-veracruz',
    displayName: 'Activo Veracruz',
    type: 'Activo',
  },
  {
    name: '5-presidentes',
    displayName: '5 Presidentes',
    type: 'Campo',
  },
  {
    name: 'gespd',
    displayName: 'GESPD',
    type: 'Gerencia',
  },
  {
    name: 'poza-rica',
    displayName: 'Poza Rica - Altamira',
    type: 'Región',
  },
  {
    name: 'aets',
    displayName: 'AETS',
    type: 'Activo',
  },
]

export default function TrustedByCarousel(): React.ReactElement {
  return (
    <section className="relative overflow-hidden border-y border-gray-200/50 bg-gradient-to-b from-white via-gray-50/30 to-white py-16 md:py-20">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px] opacity-40" />

      {/* Animated Gradient Orb */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-gradient-to-br from-header-accent/5 to-transparent blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-7xl px-6 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 border-l-2 border-header-accent bg-gray-50 px-4 py-2">
            <Sparkles size={14} className="text-header-accent" />
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-900">
              Nuestros Clientes
            </span>
          </div>
          <h2 className="mb-2 text-4xl font-bold text-gray-900 md:text-5xl">
            Campos de{' '}
            <span className="text-header-accent">
              PEMEX
            </span>
          </h2>
          <div className="mx-auto h-0.5 w-24 bg-header-accent" />
        </motion.div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Gradient Overlays */}
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-white via-white/90 to-transparent md:w-40" />
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-white via-white/90 to-transparent md:w-40" />

          {/* Scrolling Clients */}
          <div className="flex gap-6 overflow-hidden md:gap-8">
            <motion.div
              animate={{
                x: [0, -2000],
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 40,
                  ease: "linear",
                },
              }}
              className="flex shrink-0 gap-6 md:gap-8"
            >
              {[...pemexClients, ...pemexClients, ...pemexClients].map((client, idx) => (
                <motion.div
                  key={`${client.name}-${idx}`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="group relative flex h-28 w-64 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-white px-8 transition-all duration-300 hover:border-header-accent hover:shadow-xl md:h-32 md:w-72"
                >
                  {/* Top Accent Bar */}
                  <div className="absolute left-0 top-0 h-1 w-full rounded-tl-lg bg-gray-100 transition-colors group-hover:bg-header-accent" />

                  {/* Icon */}
                  <div className="absolute left-6 top-1/2 -translate-y-1/2 opacity-30 transition-opacity group-hover:opacity-50">
                    <Building2 size={28} className="text-header-accent" />
                  </div>

                  {/* Content */}
                  <div className="relative pl-8 text-center">
                    <div className="mb-1 text-base font-bold text-gray-900 transition-colors group-hover:text-header-accent md:text-lg">
                      {client.displayName}
                    </div>
                    <div className="flex items-center justify-center gap-1.5 text-xs text-gray-600">
                      <div className="h-1 w-1 bg-header-accent" />
                      <span>{client.type}</span>
                      <div className="h-1 w-1 bg-header-accent" />
                      <span className="font-semibold text-header-accent">PEMEX</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 flex flex-col items-center justify-center gap-8 md:flex-row md:gap-12"
        >
          {[
            { value: '8+', label: 'Campos Activos' },
            { value: '100%', label: 'Satisfacción' },
            { value: '24/7', label: 'Disponibilidad' },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              className="group text-center"
            >
              <div className="mb-1 text-3xl font-bold text-header-accent transition-colors group-hover:text-cyan-600">
                {stat.value}
              </div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Bottom Divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-header-accent/20 to-transparent" />
    </section>
  )
}
