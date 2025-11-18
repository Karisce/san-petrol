'use client'

import {
  Facebook as _Facebook,
  Instagram as _Instagram,
  Youtube as _Youtube,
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

const socialLinks = [
  { icon: Linkedin, href: 'https://www.linkedin.com/company/sanpetrol-xxi/', label: 'LinkedIn' }
]

export default function Footer(): React.ReactElement {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer Content */}
      <div className="mx-auto w-full max-w-7xl px-6 py-12 md:px-8 md:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_repeat(4,1fr)]">
          {/* Company Info Column */}
          <div>
            <Link href="/" className="mb-6 inline-flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center bg-header-accent">
                <Shield size={24} className="text-white" />
              </div>
              <span className="text-xl font-bold text-white">SanPetrol</span>
            </Link>

            <p className="mb-6 text-sm leading-relaxed text-gray-400">
              Empresa líder en servicios petroleros en México. Medición de hidrocarburos, tubería flexible,
              inducción mecánica y más. Tecnología de vanguardia y personal certificado para campos de PEMEX.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <a
                href="tel:+529933534476"
                className="flex items-center gap-3 text-sm text-gray-400 transition-colors hover:text-header-accent"
              >
                <Phone size={18} className="shrink-0" />
                <span>+52 993 353 4476</span>
              </a>
              <a
                href="mailto:contacto@sanpetrol.mx"
                className="flex items-center gap-3 text-sm text-gray-400 transition-colors hover:text-header-accent"
              >
                <Mail size={18} className="shrink-0" />
                <span>contacto@sanpetrol.mx</span>
              </a>
              <a
                href="mailto:licitaciones@sanpetrol.mx"
                className="flex items-center gap-3 text-sm text-gray-400 transition-colors hover:text-header-accent"
              >
                <Mail size={18} className="shrink-0" />
                <span>licitaciones@sanpetrol.mx</span>
              </a>
              <div className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin size={18} className="mt-0.5 shrink-0" />
                <span>Torre Ankor - Tabasco 2000<br />Villahermosa, Tabasco</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <Clock size={18} className="shrink-0" />
                <span>Lun - Vie: 8:00 AM - 6:00 PM</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-6 flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center bg-gray-800 text-gray-400 transition-all hover:bg-header-accent hover:text-white"
                    aria-label={social.label}
                  >
                    <Icon size={18} />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Navigation Columns */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center text-sm text-gray-400 transition-colors hover:text-header-accent"
                    >
                      <span>{link.label}</span>
                      <ArrowRight
                        size={14}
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
        <div className="mt-12 border-t border-gray-800 pt-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div>
              <h4 className="mb-3 text-sm font-semibold text-white">
                Certificaciones y Acreditaciones
              </h4>
              <div className="flex flex-wrap gap-3">
                {certifications.map((cert) => (
                  <span
                    key={cert}
                    className="border border-gray-700 bg-gray-800 px-3 py-1.5 text-xs font-medium text-gray-300"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA Button */}
            <div className="w-full md:w-auto">
              <Link
                href="/contact"
                className="btn-primary group w-full md:w-auto"
              >
                <span>Solicitar Información</span>
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 bg-gray-950">
        <div className="mx-auto w-full max-w-7xl px-6 py-6 md:px-8">
          <div className="flex flex-col items-center justify-between gap-4 text-sm text-gray-500 md:flex-row">
            <div className="text-center md:text-left">
              © {currentYear} SanPetrol XXI. Todos los derechos reservados.
            </div>
            <div className="flex flex-wrap justify-center gap-6">
              <Link href="/privacy" className="transition-colors hover:text-header-accent">
                Privacidad
              </Link>
              <Link href="/terms" className="transition-colors hover:text-header-accent">
                Términos
              </Link>
              <Link href="/cookies" className="transition-colors hover:text-header-accent">
                Cookies
              </Link>
              <Link href="/legal" className="transition-colors hover:text-header-accent">
                Avisos Legales
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
