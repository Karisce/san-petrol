'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

/**
 * HeaderBlock Component
 *
 * Apple-style minimal hero with rotating phrases
 */

const phrases = [
  'Medición de Pozos Petroleros',
  'Tubería Flexible y Slickline',
  'Estimulación y Diagnóstico',
  'Inducción Mecánica',
  'Rehabilitación de Plantas',
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
}

export default function HeaderBlock(): React.ReactElement {
  const [currentPhrase, setCurrentPhrase] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPhrase((prev) => (prev + 1) % phrases.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden bg-gray-900 sm:min-h-[700px]">
      {/* Video Background */}
      <div className="absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/videos/world-video.mp4" type="video/mp4" />
          <source src="/videos/world-video.webm" type="video/webm" />
        </video>

        {/* Dark Overlay - More opaque on mobile for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/75 sm:from-black/60 sm:via-black/50 sm:to-black/70" />

        {/* Turquoise Accent */}
        <div className="absolute inset-0 bg-gradient-to-tr from-header-accent/10 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="container-padding relative flex h-full items-center justify-center px-4 sm:px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-5xl text-center"
        >
          {/* Main Headline */}
          <motion.h1
            variants={itemVariants}
            className="mb-4 text-[2rem] font-bold leading-[1.15] tracking-tight text-white sm:mb-6 sm:text-[2.7rem] sm:leading-[1.1] md:text-[3.375rem] lg:text-[4.05rem]"
          >
            Soluciones Integrales para
            <br />
            la Industria Petrolera
          </motion.h1>

          {/* Rotating Phrase */}
          <div className="mb-8 h-10 sm:mb-12 sm:h-12 md:h-14">
            <AnimatePresence mode="wait">
              <motion.p
                key={currentPhrase}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="text-lg font-light leading-tight tracking-tight text-gray-100 sm:text-2xl md:text-3xl"
              >
                {phrases[currentPhrase]}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* CTA */}
          <motion.div variants={itemVariants}>
            <Link
              href="/contact"
              className="inline-flex min-h-[52px] items-center gap-2 border-2 border-header-accent bg-header-accent px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-all hover:scale-105 hover:border-header-accent-dark hover:bg-header-accent-dark active:scale-100 sm:gap-3 sm:px-10 sm:py-4 sm:text-sm"
            >
              <span>Solicitar Información</span>
              <ArrowRight size={16} className="sm:h-[18px] sm:w-[18px]" />
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:block sm:bottom-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="h-12 w-8 rounded-full border-2 border-white/20 p-2"
        >
          <div className="h-3 w-1 rounded-full bg-white/60" />
        </motion.div>
      </motion.div>
    </section>
  )
}
