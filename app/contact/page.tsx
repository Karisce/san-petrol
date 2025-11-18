'use client'

import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react'
import type { Metadata as _Metadata } from 'next'
import React, { useState } from 'react'

/**
 * Contact Page
 *
 * Minimalist contact page with form, company info, and location details
 */

interface ContactInfo {
  icon: React.ElementType
  label: string
  value: string
  link?: string
}

const contactInfo: ContactInfo[] = [
  {
    icon: Phone,
    label: 'Teléfono',
    value: '+52 993 353 4476',
    link: 'tel:+529933534476',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'contacto@sanpetrol.mx',
    link: 'mailto:contacto@sanpetrol.mx',
  },
  {
    icon: MapPin,
    label: 'Ubicación',
    value: 'Torre Ankor, Tabasco 2000, Villahermosa',
  },
  {
    icon: Clock,
    label: 'Horario',
    value: 'Lun - Vie: 8:00 AM - 6:00 PM',
  },
]

export default function ContactPage(): React.ReactElement {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setIsSubmitted(true)

    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        company: '',
        phone: '',
        service: '',
        message: '',
      })
      setIsSubmitted(false)
    }, 3000)
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white">
        {/* Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]" />

        {/* Gradient Orb */}
        <div className="absolute right-0 top-0 h-[500px] w-[500px] bg-gradient-to-br from-header-accent/5 to-transparent blur-3xl" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-header-text md:text-5xl lg:text-6xl">
              Conectemos{' '}
              <span className="bg-gradient-to-r from-header-accent to-cyan-600 bg-clip-text text-transparent">
                Tu Operación
              </span>
            </h1>
            <p className="text-lg text-header-text-secondary md:text-xl">
              Estamos listos para apoyar tus operaciones petroleras con tecnología de vanguardia y personal certificado.
              Contáctanos para más información.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="bg-header-bg py-16 md:py-24">
        <div className="mx-auto w-full max-w-7xl px-6 md:px-8">
          <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
            {/* Contact Form - Takes up 3 columns */}
            <div className="lg:col-span-3">
              <div className="relative overflow-hidden rounded-2xl border border-header-border bg-white/50 p-8 backdrop-blur-xl md:p-10">
                {/* Decorative gradient */}
                <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-gradient-to-br from-header-accent/10 to-transparent blur-3xl" />

                <div className="relative">
                  <h2 className="mb-2 text-2xl font-bold text-header-text md:text-3xl">
                    Envíanos un Mensaje
                  </h2>
                  <p className="mb-8 text-header-text-secondary">
                    Completa el formulario y nos pondremos en contacto contigo pronto.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid gap-6 md:grid-cols-2">
                      {/* Name */}
                      <div>
                        <label
                          htmlFor="name"
                          className="mb-2 block text-sm font-medium text-header-text"
                        >
                          Nombre Completo *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full rounded-lg border border-header-border bg-white px-4 py-3 text-header-text transition-colors focus:border-header-accent focus:outline-none focus:ring-2 focus:ring-header-accent/20"
                          placeholder="Juan Pérez"
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <label
                          htmlFor="email"
                          className="mb-2 block text-sm font-medium text-header-text"
                        >
                          Email *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full rounded-lg border border-header-border bg-white px-4 py-3 text-header-text transition-colors focus:border-header-accent focus:outline-none focus:ring-2 focus:ring-header-accent/20"
                          placeholder="juan@empresa.com"
                        />
                      </div>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">
                      {/* Company */}
                      <div>
                        <label
                          htmlFor="company"
                          className="mb-2 block text-sm font-medium text-header-text"
                        >
                          Empresa
                        </label>
                        <input
                          type="text"
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          className="w-full rounded-lg border border-header-border bg-white px-4 py-3 text-header-text transition-colors focus:border-header-accent focus:outline-none focus:ring-2 focus:ring-header-accent/20"
                          placeholder="Tu Empresa S.A."
                        />
                      </div>

                      {/* Phone */}
                      <div>
                        <label
                          htmlFor="phone"
                          className="mb-2 block text-sm font-medium text-header-text"
                        >
                          Teléfono
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full rounded-lg border border-header-border bg-white px-4 py-3 text-header-text transition-colors focus:border-header-accent focus:outline-none focus:ring-2 focus:ring-header-accent/20"
                          placeholder="+52 (229) 123-4567"
                        />
                      </div>
                    </div>

                    {/* Service */}
                    <div>
                      <label
                        htmlFor="service"
                        className="mb-2 block text-sm font-medium text-header-text"
                      >
                        Servicio de Interés
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-header-border bg-white px-4 py-3 text-header-text transition-colors focus:border-header-accent focus:outline-none focus:ring-2 focus:ring-header-accent/20"
                      >
                        <option value="">Selecciona un servicio</option>
                        <option value="medicion">Medición de Hidrocarburos</option>
                        <option value="coiled">Tubería Flexible (Coiled Tubing)</option>
                        <option value="wireline">Línea de Acero (Wireline)</option>
                        <option value="induccion">Inducción Mecánica</option>
                        <option value="bombeos">Bombeos y Estimulación</option>
                        <option value="quimicos">Inyección de Químicos</option>
                        <option value="scada">SCADA - Tiempo Real</option>
                        <option value="otros">Otros Servicios</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="message"
                        className="mb-2 block text-sm font-medium text-header-text"
                      >
                        Mensaje *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full rounded-lg border border-header-border bg-white px-4 py-3 text-header-text transition-colors focus:border-header-accent focus:outline-none focus:ring-2 focus:ring-header-accent/20"
                        placeholder="Cuéntanos sobre tu proyecto..."
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting || isSubmitted}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-header-accent to-cyan-600 px-8 py-4 font-semibold text-white transition-all hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-70 md:w-auto"
                    >
                      {isSubmitted ? (
                        <>
                          <CheckCircle2 size={20} />
                          Mensaje Enviado
                        </>
                      ) : isSubmitting ? (
                        <>
                          <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                          Enviando...
                        </>
                      ) : (
                        <>
                          <Send size={20} />
                          Enviar Mensaje
                        </>
                      )}
                    </button>
                  </form>
                </div>
              </div>
            </div>

            {/* Contact Info - Takes up 2 columns */}
            <div className="lg:col-span-2">
              <div className="space-y-6">
                <div>
                  <h3 className="mb-6 text-xl font-bold text-header-text md:text-2xl">
                    Información de Contacto
                  </h3>
                  <div className="space-y-4">
                    {contactInfo.map((info, idx) => {
                      const Icon = info.icon
                      const content = (
                        <div className="flex items-start gap-4 rounded-xl border border-header-border bg-white p-5 transition-all hover:border-header-accent hover:shadow-md">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-teal-100 to-teal-50">
                            <Icon size={24} className="text-header-accent" />
                          </div>
                          <div className="flex-1">
                            <div className="mb-1 text-sm font-medium text-header-text-secondary">
                              {info.label}
                            </div>
                            <div className="text-base font-semibold text-header-text">
                              {info.value}
                            </div>
                          </div>
                        </div>
                      )

                      return info.link ? (
                        <a key={idx} href={info.link} className="block">
                          {content}
                        </a>
                      ) : (
                        <div key={idx}>{content}</div>
                      )
                    })}
                  </div>
                </div>

                {/* Emergency Contact */}
                <div className="rounded-xl border-l-4 border-header-accent bg-teal-50 p-6">
                  <div className="mb-2 flex items-center gap-2">
                    <Phone size={20} className="text-header-accent" />
                    <h4 className="font-bold text-header-text">Atención Directa 24/7</h4>
                  </div>
                  <p className="mb-3 text-sm text-header-text-secondary">
                    Para información o cotizaciones, contáctanos:
                  </p>
                  <a
                    href="tel:+529933534476"
                    className="text-lg font-bold text-header-accent hover:text-header-accent-dark"
                  >
                    +52 993 353 4476
                  </a>
                </div>

                {/* Map Placeholder */}
                <div className="overflow-hidden rounded-xl border border-header-border">
                  <div className="relative h-64 bg-gradient-to-br from-teal-100 to-teal-50">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <MapPin size={48} className="mx-auto mb-3 text-header-accent" />
                        <div className="text-sm font-medium text-header-text">
                          Villahermosa, Tabasco
                        </div>
                        <div className="text-xs text-header-text-secondary">
                          Torre Ankor - Tabasco 2000
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Platform CTA */}
      <section className="relative overflow-hidden bg-white py-16 md:py-24">
        {/* Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]" />

        {/* Gradient Orbs */}
        <div className="absolute left-0 top-0 h-[400px] w-[400px] bg-gradient-to-br from-header-accent/5 to-transparent blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] bg-gradient-to-tl from-cyan-500/5 to-transparent blur-3xl" />

        <div className="relative mx-auto w-full max-w-7xl px-6 md:px-8">
          <div className="overflow-hidden rounded-2xl border border-header-border bg-white/50 backdrop-blur-xl">
            <div className="grid lg:grid-cols-2">
              {/* Left Content */}
              <div className="p-8 md:p-12">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-100 to-cyan-100 px-4 py-1.5">
                  <div className="h-2 w-2 animate-pulse rounded-full bg-header-accent" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-header-accent">
                    Plataforma Online
                  </span>
                </div>

                <h2 className="mb-4 text-3xl font-bold text-header-text md:text-4xl">
                  Capacítate en Nuestra{' '}
                  <span className="bg-gradient-to-r from-header-accent to-cyan-600 bg-clip-text text-transparent">
                    Plataforma de Cursos
                  </span>
                </h2>

                <p className="mb-6 text-lg text-header-text-secondary">
                  Accede a cursos especializados, certificaciones y capacitaciones en línea disponibles 24/7
                </p>

                <div className="mb-8 space-y-3">
                  {[
                    'Cursos certificados por STPS y organismos internacionales',
                    'Aprende a tu propio ritmo con material multimedia',
                    'Certificados digitales al completar cada curso',
                    'Seguimiento de progreso y estadísticas en tiempo real',
                  ].map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-100 to-teal-50">
                        <CheckCircle2 size={14} className="text-header-accent" />
                      </div>
                      <span className="text-sm text-header-text">{benefit}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href="/platform/signup"
                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-header-accent to-cyan-600 px-6 py-3 font-semibold text-white transition-all hover:shadow-lg"
                  >
                    Crear Cuenta Gratis
                  </a>
                  <a
                    href="/platform/login"
                    className="inline-flex items-center gap-2 rounded-lg border-2 border-header-border bg-white px-6 py-3 font-semibold text-header-text transition-all hover:border-header-accent hover:bg-header-hover"
                  >
                    Iniciar Sesión
                  </a>
                </div>
              </div>

              {/* Right Visual */}
              <div className="relative bg-gradient-to-br from-teal-50 to-cyan-50 p-8 md:p-12">
                {/* Decorative elements */}
                <div className="absolute right-8 top-8 h-32 w-32 rounded-full bg-gradient-to-br from-header-accent/20 to-transparent blur-2xl" />

                <div className="relative space-y-4">
                  {/* Course Cards Preview */}
                  {[
                    { title: 'Seguridad Industrial', progress: 75, students: 234 },
                    { title: 'Inspección de Equipos', progress: 45, students: 189 },
                    { title: 'Certificación API', progress: 90, students: 156 },
                  ].map((course, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg border border-header-border bg-white p-4 shadow-sm"
                      style={{ transform: `translateX(${idx * 8}px)` }}
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <div className="text-sm font-semibold text-header-text">{course.title}</div>
                        <div className="text-xs text-header-text-secondary">
                          {course.students} estudiantes
                        </div>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-gray-200">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-header-accent to-cyan-600"
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-3 pt-4">
                    {[
                      { label: 'Cursos', value: '50+' },
                      { label: 'Estudiantes', value: '2K+' },
                      { label: 'Certificados', value: '1.5K+' },
                    ].map((stat, idx) => (
                      <div key={idx} className="rounded-lg border border-header-border bg-white p-3 text-center">
                        <div className="text-xl font-bold text-header-accent">{stat.value}</div>
                        <div className="text-xs text-header-text-secondary">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Banner */}
      <section className="relative overflow-hidden border-t border-header-border bg-gradient-to-br from-teal-50 via-white to-cyan-50 py-16 md:py-20">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] opacity-50" />

        <div className="relative mx-auto w-full max-w-7xl px-6 md:px-8">
          <div className="mb-12 text-center">
            <h3 className="mb-3 text-2xl font-bold text-header-text md:text-3xl">
              Por Qué Elegirnos
            </h3>
            <p className="text-header-text-secondary">
              Compromiso con la excelencia y respuesta rápida garantizada
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {/* Response Time */}
            <div className="group relative overflow-hidden rounded-xl border border-header-border bg-white p-6 transition-all hover:border-header-accent hover:shadow-lg">
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br from-header-accent/10 to-transparent blur-2xl transition-all group-hover:from-header-accent/20" />
              <div className="relative">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-teal-100 to-teal-50">
                  <Clock size={24} className="text-header-accent" />
                </div>
                <div className="mb-2 text-3xl font-bold text-header-accent">{'<24h'}</div>
                <div className="text-sm font-medium text-header-text">Tiempo de Respuesta</div>
                <div className="mt-1 text-xs text-header-text-secondary">
                  Respuesta garantizada en menos de 24 horas hábiles
                </div>
              </div>
            </div>

            {/* Years Experience */}
            <div className="group relative overflow-hidden rounded-xl border border-header-border bg-white p-6 transition-all hover:border-header-accent hover:shadow-lg">
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br from-header-accent/10 to-transparent blur-2xl transition-all group-hover:from-header-accent/20" />
              <div className="relative">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-teal-100 to-teal-50">
                  <CheckCircle2 size={24} className="text-header-accent" />
                </div>
                <div className="mb-2 text-3xl font-bold text-header-accent">15+</div>
                <div className="text-sm font-medium text-header-text">Años de Experiencia</div>
                <div className="mt-1 text-xs text-header-text-secondary">
                  Líderes en la industria petrolera
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div className="group relative overflow-hidden rounded-xl border border-header-border bg-white p-6 transition-all hover:border-header-accent hover:shadow-lg">
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br from-header-accent/10 to-transparent blur-2xl transition-all group-hover:from-header-accent/20" />
              <div className="relative">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-teal-100 to-teal-50">
                  <CheckCircle2 size={24} className="text-header-accent" />
                </div>
                <div className="mb-2 text-3xl font-bold text-header-accent">ISO</div>
                <div className="text-sm font-medium text-header-text">Certificaciones</div>
                <div className="mt-1 text-xs text-header-text-secondary">
                  ISO 9001, 14001, 45001 y más
                </div>
              </div>
            </div>

            {/* Support */}
            <div className="group relative overflow-hidden rounded-xl border border-header-border bg-white p-6 transition-all hover:border-header-accent hover:shadow-lg">
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br from-header-accent/10 to-transparent blur-2xl transition-all group-hover:from-header-accent/20" />
              <div className="relative">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-teal-100 to-teal-50">
                  <Phone size={24} className="text-header-accent" />
                </div>
                <div className="mb-2 text-3xl font-bold text-header-accent">24/7</div>
                <div className="text-sm font-medium text-header-text">Soporte de Emergencia</div>
                <div className="mt-1 text-xs text-header-text-secondary">
                  Disponible cualquier día, cualquier hora
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
