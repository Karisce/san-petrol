'use client'

import { motion } from 'framer-motion'
import { Award, CheckCircle, TrendingUp, Users } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import React from 'react'

/**
 * StatsSection Component
 *
 * Enterprise-grade statistics section for SanPetrol
 * Serious, minimal, straight lines
 */

interface Stat {
  value: string
  label: string
  icon: LucideIcon
  suffix?: string
}

const stats: Stat[] = [
  {
    value: '25',
    suffix: '+',
    label: 'Años de Experiencia',
    icon: TrendingUp,
  },
  {
    value: '16',
    suffix: '',
    label: 'Servicios Especializados',
    icon: Users,
  },
  {
    value: '3',
    suffix: '',
    label: 'Certificaciones ISO Vigentes',
    icon: Award,
  },
  {
    value: '8,200',
    suffix: 'm',
    label: 'Profundidad Máxima CT',
    icon: TrendingUp,
  },
  {
    value: '15,000',
    suffix: '',
    label: 'PSI Capacidad de Bombeo',
    icon: CheckCircle,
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

export default function StatsSection(): React.ReactElement {
  return (
    <section className="section-spacing relative bg-gradient-to-br from-header-accent via-header-accent to-header-accent-dark">
      {/* Subtle Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:80px_80px]" />

      <div className="container-padding relative">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-5"
        >
          {stats.map((stat, idx) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="group relative overflow-hidden rounded-lg border border-white/10 bg-white/5 p-5 text-center backdrop-blur-sm transition-all hover:border-white/30 hover:bg-white/10 sm:p-6"
              >
                {/* Top Accent Bar */}
                <div className="absolute left-0 top-0 h-1 w-full rounded-tl-lg bg-white/10 transition-colors group-hover:bg-white" />

                {/* Icon */}
                <div className="mb-3 flex justify-center sm:mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-md border border-white/20 bg-white/10 text-white transition-all duration-300 group-hover:border-white/40 group-hover:bg-white/20 sm:h-14 sm:w-14">
                    <Icon size={24} className="sm:h-7 sm:w-7" />
                  </div>
                </div>

                {/* Value */}
                <div className="mb-1.5 text-3xl font-bold text-white sm:mb-2 sm:text-4xl md:text-5xl">
                  {stat.value}
                  {stat.suffix && (
                    <span className="text-2xl sm:text-3xl md:text-4xl">{stat.suffix}</span>
                  )}
                </div>

                {/* Label */}
                <div className="text-[10px] font-semibold uppercase leading-tight tracking-wider text-white/80 sm:text-xs md:text-sm">
                  {stat.label}
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
