'use client'

import { Clock, Shield, X } from 'lucide-react'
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
        return 'bg-red-900 border-b border-red-700'
      case 'announcement':
        return 'bg-zinc-900 border-b border-zinc-700'
      default:
        return 'bg-zinc-900 border-b border-header-accent/30'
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
      className={`relative flex w-full items-center justify-center px-4 py-3 sm:px-6 lg:px-8 ${getVariantStyles()}`}
      style={{ minHeight: '52px' }}
      role="banner"
      aria-label="Promotional announcement"
    >

      {/* Content */}
      <div className="relative flex flex-wrap items-center justify-center gap-3 pr-10 text-center sm:pr-12">
        <div className="flex items-center gap-3">
          <div className="flex h-7 w-7 items-center justify-center border border-header-accent/40 bg-header-accent/10">
            {getIcon()}
          </div>
          <span className="text-sm font-semibold uppercase tracking-wider text-white sm:text-sm">
            {message}
          </span>
        </div>
        <Link
          href={linkHref}
          className="inline-flex items-center border-2 border-header-accent bg-header-accent px-5 py-1.5 text-xs font-bold uppercase tracking-wider text-white transition-all hover:border-header-accent-dark hover:bg-header-accent-dark"
        >
          {linkText}
        </Link>
      </div>

      {/* Close Button */}
      <button
        onClick={handleClose}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 text-gray-400 transition-all hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 sm:right-6 lg:right-8"
        style={{ zIndex: 9999 }}
        aria-label="Dismiss announcement"
        type="button"
      >
        <X size={16} strokeWidth={2.5} aria-hidden="true" />
      </button>
    </div>
  )
}
