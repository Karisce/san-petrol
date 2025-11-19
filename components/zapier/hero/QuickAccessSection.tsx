'use client'

import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Gauge,
  Shield,
  Users,
  Zap
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'

/**
 * QuickAccessSection Component
 *
 * Sección de acceso rápido a servicios petroleros de SanPetrol
 * Diseño industrial profesional para servicios especializados
 */

interface ServiceDetail {
  id: string
  title: string
  description: string
  iconSrc: string
  features: string[]
  quickActions: {
    label: string
    href: string
    primary?: boolean
  }[]
  stats: {
    icon: LucideIcon
    value: string
    label: string
  }[]
}

const services: ServiceDetail[] = [
  {
    id: 'medicion',
    title: 'Medición de Hidrocarburos',
    description: 'Incorporamos la última tecnología en medición y diagnóstico de pozos petroleros con equipos de precisión certificados',
    iconSrc: '/iconos/medicion-de-hidrocarburos.png',
    features: [
      'Medición multifásica de alta precisión',
      'Sistemas de medición fiscal certificados',
      'Calibración y verificación en sitio',
      'Integración con sistemas SCADA en tiempo real',
      'Cumplimiento de normativas nacionales e internacionales'
    ],
    stats: [
      { icon: Shield, value: '99.9%', label: 'Precisión Certificada' },
      { icon: Clock, value: '24/7', label: 'Soporte Técnico' },
      { icon: Users, value: '25+', label: 'Años de Experiencia' }
    ],
    quickActions: [
      { label: 'Solicitar Servicio', href: '/get-quote?service=medicion', primary: true },
      { label: 'Conocer Más', href: '/services/hydrocarbon-measurement' }
    ]
  },
  {
    id: 'tuberia',
    title: 'Tubería Flexible',
    description: 'Unidades de tubería flexible de última generación para intervención, estimulación y mantenimiento de pozos con capacidad de 8,200 metros',
    iconSrc: '/iconos/tuberia-flexible.png',
    features: [
      'Limpieza mecánica y desplazamiento de fluidos',
      'Estimulación ácida y fracturamiento',
      'Cementaciones forzadas',
      'Operaciones de pesca y molienda',
      'Registro y adquisición de datos en tiempo real'
    ],
    stats: [
      { icon: Gauge, value: '20,000', label: 'PSI máx.' },
      { icon: Clock, value: '48h', label: 'Respuesta' },
      { icon: Shield, value: 'ISO', label: 'Certificado' }
    ],
    quickActions: [
      { label: 'Solicitar Servicio', href: '/get-quote?service=tuberia', primary: true },
      { label: 'Conocer Más', href: '/services/coiled-tubing' }
    ]
  },
  {
    id: 'wireline',
    title: 'Línea de Acero',
    description: 'Servicios de slickline con equipos certificados para diagnóstico, evaluación y mantenimiento de pozos petroleros',
    iconSrc: '/iconos/linea-de-acero.png',
    features: [
      'Registros eléctricos de formación',
      'Cañoneo de pozos de alta precisión',
      'Toma de presiones de fondo de pozo',
      'Muestreo de fluidos en condiciones de yacimiento',
      'Instalación de válvulas y herramientas de fondo'
    ],
    stats: [
      { icon: Gauge, value: '15,000', label: 'Pies Profundidad' },
      { icon: Users, value: '30+', label: 'Operadores Cert.' },
      { icon: Shield, value: 'ISO', label: 'Certificado' }
    ],
    quickActions: [
      { label: 'Solicitar Servicio', href: '/get-quote?service=wireline', primary: true },
      { label: 'Conocer Más', href: '/services/wireline' }
    ]
  }
]

export default function QuickAccessSection(): React.ReactElement {
  const [selectedService, setSelectedService] = useState<string>(services[0]!.id)
  const activeService = services.find(s => s.id === selectedService) || services[0]!

  return (
    <section className="relative bg-gray-50 py-16 md:py-24">
      {/* Top border accent */}
      <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-header-accent/50 to-transparent" />

      <div className="container-padding relative">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <div className="mb-4 inline-flex items-center gap-2 border-l-2 border-header-accent bg-gray-50 px-4 py-2">
            <Zap size={14} className="text-header-accent" />
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-900">
              Servicios Certificados
            </span>
          </div>
          <h2 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
            Soluciones Técnicas Especializadas
          </h2>
          <div className="mx-auto mb-4 h-0.5 w-24 bg-header-accent" />
          <p className="mx-auto max-w-2xl text-lg text-gray-600">
            Tecnología de vanguardia y personal certificado para operaciones petroleras de producción y mantenimiento
          </p>
        </div>

        {/* Service Selector Tabs */}
        <div className="mb-8 grid gap-6 sm:grid-cols-3">
          {services.map((service) => {
            const isActive = selectedService === service.id

            return (
              <button
                key={service.id}
                onClick={() => setSelectedService(service.id)}
                className={`
                  group relative flex items-center gap-4 border-2 p-5 text-left transition-all
                  ${isActive
                    ? 'border-header-accent bg-header-accent text-white shadow-lg'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-header-accent hover:bg-gray-50 hover:shadow-md'
                  }
                `}
              >
                <div className={`
                  flex h-16 w-16 shrink-0 items-center justify-center rounded-md border-2 transition-all
                  ${isActive
                    ? 'border-white/30 bg-white/10'
                    : 'border-gray-300 bg-gray-100 group-hover:border-header-accent group-hover:bg-header-accent/10'
                  }
                `}>
                  <Image
                    src={service.iconSrc}
                    alt={service.title}
                    width={40}
                    height={40}
                    className="object-contain transition-all"
                    style={isActive ? {
                      filter: 'brightness(0) invert(1) drop-shadow(0 0 0.3px rgba(255,255,255,0.8))'
                    } : {
                      filter: 'invert(60%) sepia(85%) saturate(3500%) hue-rotate(160deg) brightness(95%) contrast(110%) drop-shadow(0 0 0.3px rgba(0,188,212,0.6))'
                    }}
                  />
                </div>
                <div className="flex-1">
                  <div className={`text-sm font-bold uppercase tracking-wide ${isActive ? 'text-white' : 'text-gray-900'}`}>
                    {service.title}
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        {/* Active Service Details */}
        <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg transition-all duration-300">
          {/* Top Accent Bar */}
          <div className="absolute left-0 top-0 z-10 h-1 w-full rounded-tl-xl bg-header-accent" />

          <div className="grid gap-0 lg:grid-cols-2">
            {/* Left: Service Information */}
            <div className="relative z-10 bg-white p-8 md:p-10">
              {/* Header */}
              <div className="mb-6 flex items-start gap-4">
                <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-md border-2 border-header-accent bg-white">
                  <Image
                    src={activeService.iconSrc}
                    alt={activeService.title}
                    width={60}
                    height={60}
                    className="object-contain"
                    style={{ filter: 'invert(60%) sepia(85%) saturate(3500%) hue-rotate(160deg) brightness(95%) contrast(110%) drop-shadow(0 0 0.3px rgba(0,188,212,0.6))' }}
                  />
                </div>
                <div className="flex-1">
                  <h3 className="mb-3 text-xl font-bold text-gray-900">
                    {activeService.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-600">
                    {activeService.description}
                  </p>
                </div>
              </div>

              {/* Features List */}
              <div className="mb-8">
                <h4 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-gray-700">
                  <CheckCircle2 size={16} className="text-header-accent" />
                  <span>Servicios Incluidos</span>
                </h4>
                <div className="space-y-2.5">
                  {activeService.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <div className="mt-1 h-1.5 w-1.5 shrink-0 bg-header-accent" />
                      <span className="text-sm leading-relaxed text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex flex-col gap-3 sm:flex-row">
                {activeService.quickActions.map((action, idx) => (
                  <Link
                    key={idx}
                    href={action.href}
                    className={`
                      group inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold uppercase tracking-wider transition-all
                      ${action.primary
                        ? 'border-2 border-header-accent bg-header-accent text-white shadow-lg hover:border-header-accent-dark hover:bg-header-accent-dark'
                        : 'border-2 border-gray-400 bg-white text-gray-700 hover:border-header-accent hover:bg-gray-50'
                      }
                    `}
                  >
                    {action.label}
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Right: Service Image */}
            <div className="relative h-full min-h-[400px] overflow-hidden bg-gradient-to-br from-gray-100 via-gray-50 to-gray-100 lg:min-h-[500px]">
              {/* Image Placeholder - REPLACE WITH ACTUAL IMAGES */}
              <div className="absolute inset-0">
                {/* Grid Pattern Background */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000006_1px,transparent_1px),linear-gradient(to_bottom,#00000006_1px,transparent_1px)] bg-[size:40px_40px]" />

                {/* Service Icon Watermark */}
                <div className="absolute inset-0 flex items-center justify-center opacity-10">
                  <Image
                    src={activeService.iconSrc}
                    alt={activeService.title}
                    width={300}
                    height={300}
                    className="object-contain"
                    style={{ filter: 'invert(60%) sepia(85%) saturate(3500%) hue-rotate(160deg) brightness(95%) contrast(105%)' }}
                  />
                </div>

                {/* Image Placeholder Text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                  <div className="mb-4 flex h-28 w-28 items-center justify-center rounded-lg border-2 border-dashed border-gray-400 bg-white/80">
                    <Image
                      src={activeService.iconSrc}
                      alt={activeService.title}
                      width={68}
                      height={68}
                      className="object-contain"
                      style={{ filter: 'invert(60%) sepia(85%) saturate(3500%) hue-rotate(160deg) brightness(95%) contrast(110%) drop-shadow(0 0 0.3px rgba(0,188,212,0.6))' }}
                    />
                  </div>
                  <p className="text-sm font-semibold text-gray-600">
                    Imagen del Servicio
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Recomendado: 800x600px
                  </p>
                  <p className="mt-2 max-w-xs text-xs text-gray-500">
                    Foto de equipo en campo, operaciones, o personal técnico
                  </p>
                </div>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 via-transparent to-transparent" />
              </div>

              {/* Stats Overlay - Positioned over image */}
              <div className="absolute bottom-6 right-6 flex flex-col gap-3">
                {activeService.stats.map((stat, idx) => {
                  const StatIcon = stat.icon
                  return (
                    <div key={idx} className="flex items-center gap-3 rounded-lg border border-white/40 bg-white/90 px-4 py-2.5 backdrop-blur-sm">
                      <StatIcon size={20} className="text-header-accent" />
                      <div>
                        <div className="text-lg font-bold text-gray-900">{stat.value}</div>
                        <div className="text-xs text-gray-600">{stat.label}</div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600">
            ¿Requiere soluciones personalizadas para su campo petrolero?{' '}
            <Link href="/contact" className="font-bold text-header-accent hover:underline">
              Contáctenos para asesoría técnica y soluciones a medida
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
