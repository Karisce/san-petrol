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
      <div className="relative mx-auto w-full max-w-6xl px-6 py-12 md:px-8 md:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_repeat(4,1fr)]">
          {/* Company Info Column */}
          <div>
            <Link href="/" className="mb-4 inline-block">
              <img src="/images/sp-claro.png" alt="SanPetrol XXI" className="h-20 w-auto md:h-24" />
            </Link>

            <p className="mb-6 text-sm leading-relaxed text-gray-200">
              Empresa líder en servicios petroleros en México. Medición de hidrocarburos, tubería flexible,
              inducción mecánica y más. Tecnología de vanguardia y personal certificado para campos de PEMEX.
            </p>
          </div>

          {/* Navigation Columns */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <div className="mb-4 flex items-center gap-2">
                <div className="h-px flex-1 bg-white/20" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                  {section.title}
                </h3>
              </div>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center border-l-2 border-transparent pl-3 text-sm text-gray-300 transition-all hover:border-header-accent hover:text-header-accent"
                    >
                      <span className="font-medium">{link.label}</span>
                      <ArrowRight
                        size={12}
                        className="ml-1 opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Certifications and CTA Section */}
        <div className="mt-12 border-t border-white/20 pt-8">
          <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
            {/* Certifications - Minimal Icons */}
            <div className="flex items-center gap-6">
              {certifications.map((cert) => (
                <div key={cert} className="group flex items-center gap-2 transition-all">
                  <Shield size={16} className="text-gray-400 transition-colors group-hover:text-header-accent" />
                  <span className="text-xs font-medium text-gray-300 transition-colors group-hover:text-white">
                    {cert}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 border-2 border-header-accent bg-header-accent px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition-all hover:border-header-accent-dark hover:bg-header-accent-dark"
            >
              <span>Solicitar Información</span>
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
