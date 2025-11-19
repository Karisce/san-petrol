'use client'

import {
  ArrowRight,
  Clock,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Shield
} from 'lucide-react'
import Link from 'next/link'
import React from 'react'

/**
 * Footer Component
 *
 * Professional footer with company information, navigation, contact details,
 * and certifications. Uses turquoise brand colors.
 */

interface FooterLink {
  label: string
  href: string
}

interface FooterSection {
  title: string
  links: FooterLink[]
}

const footerSections: FooterSection[] = [
  {
    title: 'Servicios',
    links: [
      { label: 'Medición de Hidrocarburos', href: '/services/hydrocarbon-measurement' },
      { label: 'Tubería Flexible', href: '/services/coiled-tubing' },
      { label: 'Línea de Acero', href: '/services/wireline' },
      { label: 'Estimulación de Pozos', href: '/services/well-stimulation' }
    ]
  },
  {
    title: 'Empresa',
    links: [
      { label: 'Quiénes Somos', href: '/about' },
      { label: 'Misión y Visión', href: '/about/mission-vision' },
      { label: 'Certificaciones', href: '/about/certifications' },
      { label: 'Clientes', href: '/about/clients' },
      { label: 'Contacto', href: '/contact' }
    ]
  },
  {
    title: 'Soluciones',
    links: [
      { label: 'Herramientas de Completación', href: '/solutions/completion-tools' },
      { label: 'Servicios Auxiliares', href: '/solutions/auxiliary-services' },
      { label: 'HSE', href: '/solutions/hse' },
      { label: 'Sistema de Gestión', href: '/solutions/management-system' }
    ]
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacidad', href: '/privacy' },
      { label: 'Términos y Condiciones', href: '/terms' },
      { label: 'Cookies', href: '/cookies' },
      { label: 'Avisos Legales', href: '/legal-notices' }
    ]
  }
]

const certifications = [
  'ISO 9001:2015',
  'ISO 14001:2015',
  'ISO 45001:2018'
]


export default function Footer(): React.ReactElement {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-[#2C3E50]/95 via-[#34495E]/95 to-[#2C3E50]/95 text-gray-100 backdrop-blur-xl">
      {/* Glassmorphism overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5" />

      {/* Top Border */}
      <div className="h-px bg-white/10" />

      {/* Main Footer Content */}
      <div className="relative mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12 md:px-8 md:py-16">
        <div className="grid gap-8 sm:gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_repeat(4,1fr)]">
          {/* Company Info Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="mb-3 inline-block sm:mb-4">
              <img src="/images/sp-claro.png" alt="SanPetrol XXI" className="h-16 w-auto sm:h-20 md:h-24" />
            </Link>

            <p className="mb-4 text-xs leading-relaxed text-gray-200 sm:mb-6 sm:text-sm">
              Empresa líder en servicios petroleros en México. Medición de hidrocarburos, tubería flexible,
              inducción mecánica y más. Tecnología de vanguardia y personal certificado para campos de PEMEX.
            </p>
          </div>

          {/* Navigation Columns */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <div className="mb-3 flex items-center gap-2 sm:mb-4">
                <div className="h-px flex-1 bg-white/20" />
                <h3 className="text-[10px] font-bold uppercase tracking-wider text-white sm:text-xs">
                  {section.title}
                </h3>
              </div>
              <ul className="space-y-1.5 sm:space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex min-h-[32px] items-center border-l-2 border-transparent pl-2 text-xs text-gray-300 transition-all hover:border-header-accent hover:text-header-accent sm:pl-3 sm:text-sm"
                    >
                      <span className="font-medium leading-snug">{link.label}</span>
                      <ArrowRight
                        size={10}
                        className="ml-1 opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100 sm:h-3 sm:w-3"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Certifications and CTA Section */}
        <div className="mt-8 border-t border-white/20 pt-6 sm:mt-12 sm:pt-8">
          <div className="flex flex-col items-center justify-between gap-6 sm:gap-8 lg:flex-row">
            {/* Certifications - Minimal Icons */}
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              {certifications.map((cert) => (
                <div key={cert} className="group flex items-center gap-1.5 transition-all sm:gap-2">
                  <Shield size={14} className="shrink-0 text-gray-400 transition-colors group-hover:text-header-accent sm:h-4 sm:w-4" />
                  <span className="text-[10px] font-medium text-gray-300 transition-colors group-hover:text-white sm:text-xs">
                    {cert}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <Link
              href="/contact"
              className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 border-2 border-header-accent bg-header-accent px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-all hover:border-header-accent-dark hover:bg-header-accent-dark sm:w-auto sm:px-8 sm:py-3.5 sm:text-sm"
            >
              <span>Solicitar Información</span>
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1 sm:h-4 sm:w-4" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
