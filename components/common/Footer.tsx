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
    <footer className="relative overflow-hidden bg-zinc-900 text-gray-100">
      {/* Top Border */}
      <div className="h-px bg-zinc-800" />

      {/* Main Footer Content */}
      <div className="relative mx-auto w-full max-w-6xl px-6 py-12 md:px-8 md:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_repeat(4,1fr)]">
          {/* Company Info Column */}
          <div>
            <Link href="/" className="mb-6 inline-block">
              <img src="/images/sp-logo.png" alt="SanPetrol XXI" className="h-12 w-auto" />
            </Link>

            <p className="mb-6 text-sm leading-relaxed text-gray-200">
              Empresa líder en servicios petroleros en México. Medición de hidrocarburos, tubería flexible,
              inducción mecánica y más. Tecnología de vanguardia y personal certificado para campos de PEMEX.
            </p>

            {/* Contact Info */}
            <div className="space-y-2.5 border-l-2 border-header-accent/30 pl-4">
              <a
                href="tel:+529933534476"
                className="group flex items-center gap-3 text-sm text-gray-100 transition-colors hover:text-header-accent"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-sm border border-gray-700 bg-gray-950 transition-all group-hover:border-header-accent group-hover:bg-header-accent">
                  <Phone size={14} className="transition-colors group-hover:text-white" />
                </div>
                <span className="font-medium">+52 993 353 4476</span>
              </a>
              <a
                href="mailto:contacto@sanpetrol.mx"
                className="group flex items-center gap-3 text-sm text-gray-100 transition-colors hover:text-header-accent"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-sm border border-gray-700 bg-gray-950 transition-all group-hover:border-header-accent group-hover:bg-header-accent">
                  <Mail size={14} className="transition-colors group-hover:text-white" />
                </div>
                <span className="font-medium">contacto@sanpetrol.mx</span>
              </a>
              <a
                href="https://www.linkedin.com/company/sanpetrol-xxi/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 text-sm text-gray-100 transition-colors hover:text-header-accent"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-sm border border-gray-700 bg-gray-950 transition-all group-hover:border-header-accent group-hover:bg-header-accent">
                  <Linkedin size={14} className="transition-colors group-hover:text-white" />
                </div>
                <span className="font-medium">LinkedIn</span>
              </a>
              <div className="flex items-start gap-3 text-sm text-gray-100">
                <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-sm border border-gray-700 bg-gray-950">
                  <MapPin size={14} />
                </div>
                <span className="mt-1 font-medium">Torre Ankor - Tabasco 2000<br />Villahermosa, Tabasco</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-100">
                <div className="flex h-8 w-8 items-center justify-center rounded-sm border border-gray-700 bg-gray-950">
                  <Clock size={14} />
                </div>
                <span className="font-medium">Lun - Vie: 8:00 AM - 6:00 PM</span>
              </div>
            </div>
          </div>

          {/* Navigation Columns */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <div className="mb-4 flex items-center gap-2">
                <div className="h-px flex-1 bg-gray-700" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                  {section.title}
                </h3>
              </div>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center border-l-2 border-transparent pl-3 text-sm text-gray-200 transition-all hover:border-header-accent hover:text-header-accent"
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

        {/* Certifications Badge Section */}
        <div className="mt-12 border-t-2 border-gray-700 pt-8">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex-1">
              <div className="mb-4 flex items-center gap-3">
                <Shield size={18} className="text-header-accent" />
                <h4 className="text-sm font-bold uppercase tracking-wider text-white">
                  Certificaciones ISO
                </h4>
              </div>
              <div className="flex flex-wrap gap-3">
                {certifications.map((cert) => (
                  <span
                    key={cert}
                    className="rounded-sm border-2 border-gray-700 bg-gray-950 px-4 py-2 text-xs font-bold uppercase tracking-wider text-gray-100 transition-all hover:border-header-accent hover:text-header-accent"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA Button */}
            <div className="w-full lg:w-auto">
              <Link
                href="/contact"
                className="group inline-flex w-full items-center justify-center gap-2 border-2 border-header-accent bg-header-accent px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition-all hover:border-header-accent-dark hover:bg-header-accent-dark lg:w-auto"
              >
                <span>Solicitar Información</span>
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
