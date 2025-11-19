'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import React, { useState, useEffect } from 'react'

/**
 * HeaderBlock Component
 *
 * Apple-style minimal hero with rotating phrases
 */

const phrases = [
  'Medición de Hidrocarburos',
  'Tubería Flexible',
  'Estimulación de Pozos',
  'Línea de Acero',
  'Bombeos Alta Presión',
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
      ease: [0.25, 0.46, 0.45, 0.94],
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
    <section className="relative h-screen min-h-[700px] overflow-hidden bg-gray-900">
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

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />

        {/* Turquoise Accent */}
        <div className="absolute inset-0 bg-gradient-to-tr from-header-accent/10 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="container-padding relative flex h-full items-center justify-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-5xl text-center"
        >
          {/* Main Headline */}
          <motion.h1
            variants={itemVariants}
            className="mb-6 text-[2.7rem] font-bold leading-[1.1] tracking-tight text-white md:text-[3.375rem] lg:text-[4.05rem]"
          >
            Excelencia, Innovación
            <br />
            y Tecnología
          </motion.h1>

          {/* Rotating Phrase */}
          <div className="mb-12 h-12 md:h-14">
            <AnimatePresence mode="wait">
              <motion.p
                key={currentPhrase}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="text-2xl font-light tracking-tight text-gray-100 md:text-3xl"
              >
                {phrases[currentPhrase]}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* CTA */}
          <motion.div variants={itemVariants}>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 border-2 border-header-accent bg-header-accent px-10 py-4 text-sm font-bold uppercase tracking-wider text-white transition-all hover:scale-105 hover:border-header-accent-dark hover:bg-header-accent-dark"
            >
              <span>Descubre más</span>
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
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
