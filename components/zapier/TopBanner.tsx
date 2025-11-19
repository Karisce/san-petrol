'use client'

import { Clock, Shield, X, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'

/**
 * TopBanner Component
 *
 * Promotional banner for SanPetrol services.
 * Features:
 * - Dismissible with localStorage persistence
 * - Industrial design with slate gray tones
 * - Turquoise brand accents
 * - Responsive design
 * - Accessible (ARIA labels, keyboard navigation)
 */

interface TopBannerProps {
  message?: string
  linkText?: string
  linkHref?: string
  storageKey?: string
  variant?: 'emergency' | 'promo' | 'announcement'
}

export default function TopBanner({
  message = 'Servicios petroleros 24/7 disponibles • Operaciones especializadas PEMEX',
  linkText = 'Contactar',
  linkHref = '/contact',
  storageKey = 'sanpetrol-banner-closed',
  variant = 'promo'
}: TopBannerProps) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    // Check if banner was previously dismissed
    if (typeof window !== 'undefined') {
      const wasClosed = localStorage.getItem(storageKey)
      setShow(!wasClosed)
    }
  }, [storageKey])

  if (!show) return null

  const handleClose = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(storageKey, 'true')
    }
    setShow(false)
  }

  const getVariantStyles = () => {
    switch (variant) {
      case 'emergency':
        return 'bg-red-900/95 border-b border-red-700/50 backdrop-blur-lg'
      case 'announcement':
        return 'bg-gradient-to-r from-[#2C3E50]/95 via-[#34495E]/95 to-[#2C3E50]/95 border-b border-white/10 backdrop-blur-lg'
      default:
        return 'bg-gradient-to-r from-[#2C3E50]/95 via-[#34495E]/95 to-[#2C3E50]/95 border-b border-header-accent/30 backdrop-blur-lg'
    }
  }

  const getIcon = () => {
    switch (variant) {
      case 'emergency':
        return <Shield size={18} className="text-white" />
      case 'announcement':
        return <Clock size={18} className="text-white" />
      default:
        return <Shield size={18} className="text-white" />
    }
  }

  return (
    <div
      className={`relative flex w-full items-center justify-center px-3 py-2.5 sm:px-6 sm:py-3 lg:px-8 ${getVariantStyles()}`}
      style={{ minHeight: '48px' }}
      role="banner"
      aria-label="Promotional announcement"
    >
      {/* Glassmorphism overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/5 via-transparent to-white/5" />

      {/* Content */}
      <div className="relative flex flex-wrap items-center justify-center gap-2 pr-9 text-center sm:gap-3 sm:pr-12">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden h-7 w-7 shrink-0 items-center justify-center border border-header-accent/40 bg-header-accent/10 xs:flex">
            {getIcon()}
          </div>
          <span className="text-xs font-semibold uppercase tracking-wide text-white sm:text-sm sm:tracking-wider">
            {message}
          </span>
        </div>
        <Link
          href={linkHref}
          className="group flex min-h-[32px] items-center gap-1.5 text-xs font-semibold text-white transition-all hover:gap-2 sm:text-sm"
          aria-label={linkText}
        >
          <span>{linkText}</span>
          <ArrowRight size={14} className="text-header-accent transition-transform group-hover:translate-x-1 sm:h-4 sm:w-4" />
        </Link>
      </div>

      {/* Close Button */}
      <button
        onClick={handleClose}
        className="absolute right-2 top-1/2 flex min-h-[32px] min-w-[32px] -translate-y-1/2 items-center justify-center p-1.5 text-gray-400 transition-all hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 active:bg-white/20 sm:right-4 lg:right-6"
        style={{ zIndex: 9999 }}
        aria-label="Dismiss announcement"
        type="button"
      >
        <X size={16} strokeWidth={2.5} aria-hidden="true" />
      </button>
    </div>
  )
}
