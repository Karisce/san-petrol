'use client'

import { useState } from 'react'
import {
  Briefcase,
  MapPin,
  Clock,
  ChevronDown,
  X,
  Search,
  ArrowRight,
  Sparkles,
} from 'lucide-react'

/**
 * Careers Page - Minimalist & Tech-forward
 *
 * Clean, modern design matching the homepage aesthetic
 */

interface Job {
  id: string
  title: string
  department: string
  location: string
  type: string
  description: string
  responsibilities: string[]
  requirements: string[]
}

const jobs: Job[] = [
  {
    id: '1',
    title: 'Inspector de Ensayos No Destructivos',
    department: 'Inspección',
    location: 'Ciudad del Carmen, Campeche',
    type: 'Tiempo completo',
    description:
      'Únete a nuestro equipo de inspección para realizar ensayos no destructivos en equipos críticos de la industria petrolera.',
    responsibilities: [
      'Realizar inspecciones de ultrasonido, líquidos penetrantes y partículas magnéticas',
      'Elaborar reportes técnicos detallados',
      'Garantizar cumplimiento de normas y estándares de calidad',
      'Mantener equipos de inspección en condiciones óptimas',
    ],
    requirements: [
      'Certificación ASNT Level II en al menos dos métodos END',
      '2+ años de experiencia en inspección industrial',
      'Conocimiento de normas API y ASME',
      'Disponibilidad para viajar',
    ],
  },
  {
    id: '2',
    title: 'Ingeniero de Certificación',
    department: 'Certificación',
    location: 'Villahermosa, Tabasco',
    type: 'Tiempo completo',
    description:
      'Certifica equipos de izaje y maquinaria pesada, asegurando el cumplimiento de estándares de seguridad nacionales e internacionales.',
    responsibilities: [
      'Inspeccionar y certificar grúas, montacargas y equipos de levante',
      'Verificar cumplimiento con normativas STPS y NOM',
      'Emitir certificados y reportes técnicos',
      'Asesorar clientes sobre mantenimiento preventivo',
    ],
    requirements: [
      'Ingeniería Mecánica o afín',
      '3+ años certificando equipos industriales',
      'Conocimiento de NOM-006-STPS',
      'Licencia de conducir vigente',
    ],
  },
  {
    id: '3',
    title: 'Instructor de Capacitación',
    department: 'Capacitación',
    location: 'Coatzacoalcos, Veracruz',
    type: 'Tiempo completo',
    description:
      'Imparte cursos de seguridad industrial y capacitación técnica para personal de la industria petrolera.',
    responsibilities: [
      'Diseñar e impartir cursos de seguridad industrial',
      'Evaluar y certificar participantes',
      'Actualizar material didáctico',
      'Mantener registro de capacitaciones',
    ],
    requirements: [
      'Certificación como instructor STPS',
      'Experiencia en RigPass, trabajos en alturas o espacios confinados',
      'Excelentes habilidades de comunicación',
      'Conocimientos de plataforma LMS (deseable)',
    ],
  },
  {
    id: '4',
    title: 'Técnico de Mantenimiento',
    department: 'Operaciones',
    location: 'Poza Rica, Veracruz',
    type: 'Tiempo completo',
    description:
      'Mantén equipos de inspección y certificación en óptimas condiciones, garantizando disponibilidad y precisión.',
    responsibilities: [
      'Mantenimiento preventivo y correctivo de equipos END',
      'Calibración de instrumentos de medición',
      'Gestión de inventario de refacciones',
      'Soporte técnico en campo',
    ],
    requirements: [
      'Técnico en Electromecánica o afín',
      '2+ años en mantenimiento de equipos industriales',
      'Conocimiento de metrología',
      'Capacidad para resolver problemas técnicos',
    ],
  },
  {
    id: '5',
    title: 'Desarrollador Full-Stack',
    department: 'Tecnología',
    location: 'Remoto / CDMX',
    type: 'Tiempo completo',
    description:
      'Desarrolla nuestra plataforma de gestión de capacitación y certificaciones usando tecnologías modernas.',
    responsibilities: [
      'Desarrollar features en React/Next.js',
      'Diseñar e implementar APIs con Node.js',
      'Optimizar rendimiento y experiencia de usuario',
      'Colaborar con equipo de producto y diseño',
    ],
    requirements: [
      'Licenciatura en Sistemas o experiencia equivalente',
      '3+ años en desarrollo web full-stack',
      'Dominio de TypeScript, React, Node.js',
      'Experiencia con bases de datos SQL/NoSQL',
    ],
  },
  {
    id: '6',
    title: 'Coordinador de Seguridad',
    department: 'Seguridad',
    location: 'Reynosa, Tamaulipas',
    type: 'Tiempo completo',
    description:
      'Implementa y supervisa programas de seguridad industrial, garantizando entornos de trabajo seguros.',
    responsibilities: [
      'Desarrollar e implementar políticas de seguridad',
      'Realizar auditorías de seguridad',
      'Investigar incidentes y proponer acciones correctivas',
      'Capacitar personal en procedimientos de seguridad',
    ],
    requirements: [
      'Ingeniería Industrial o en Seguridad',
      'Certificación en Seguridad e Higiene',
      '5+ años gestionando programas de seguridad',
      'Conocimiento profundo de normativas STPS',
    ],
  },
]

const departments = ['Todos', 'Inspección', 'Certificación', 'Capacitación', 'Operaciones', 'Tecnología', 'Seguridad']

export default function CareersPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('Todos')
  const [expandedJob, setExpandedJob] = useState<string | null>(null)
  const [showApplicationModal, setShowApplicationModal] = useState(false)
  const [selectedJobTitle, setSelectedJobTitle] = useState('')

  const filteredJobs = jobs.filter((job) => {
    const matchesDepartment = selectedDepartment === 'Todos' || job.department === selectedDepartment
    const matchesSearch =
      searchQuery === '' ||
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.department.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesDepartment && matchesSearch
  })

  const handleApply = (jobTitle: string) => {
    setSelectedJobTitle(jobTitle)
    setShowApplicationModal(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section - Minimalist */}
      <section className="relative overflow-hidden bg-white">
        {/* Grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]" />

        {/* Gradient orb */}
        <div className="absolute right-0 top-0 h-[500px] w-[500px] bg-gradient-to-br from-header-accent/5 to-transparent blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 md:px-8 md:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-header-accent/20 bg-header-accent/5 px-4 py-1.5 text-sm font-medium text-header-accent">
              <Sparkles size={14} />
              <span>Únete a Nuestro Equipo</span>
            </div>

            <h1 className="mb-6 text-5xl font-bold tracking-tight text-gray-900 md:text-6xl">
              Construye tu{' '}
              <span className="bg-gradient-to-r from-header-accent to-cyan-600 bg-clip-text text-transparent">
                Carrera
              </span>
            </h1>

            <p className="mb-12 text-lg leading-relaxed text-gray-600 md:text-xl">
              Forma parte de una empresa líder en inspección y certificación industrial.
              Ofrecemos desarrollo profesional, capacitación continua y un ambiente de trabajo excepcional.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 border-t border-gray-200 pt-8">
              <div>
                <div className="mb-1 text-3xl font-bold text-header-accent">15+</div>
                <div className="text-sm text-gray-600">Años de experiencia</div>
              </div>
              <div>
                <div className="mb-1 text-3xl font-bold text-header-accent">500+</div>
                <div className="text-sm text-gray-600">Colaboradores</div>
              </div>
              <div>
                <div className="mb-1 text-3xl font-bold text-header-accent">4.8★</div>
                <div className="text-sm text-gray-600">Satisfacción laboral</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Filter - Glassmorphic */}
      <section className="sticky top-0 z-40 border-b border-gray-200 bg-white/80 backdrop-blur-lg">
        <div className="mx-auto max-w-7xl px-6 py-6 md:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-6">
            {/* Search */}
            <div className="relative flex-1">
              <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar posiciones..."
                className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-12 pr-4 text-gray-900 transition-all focus:border-header-accent focus:outline-none focus:ring-2 focus:ring-header-accent/20"
              />
            </div>

            {/* Department Filter */}
            <div className="flex items-center gap-4">
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-900 transition-all hover:border-header-accent focus:border-header-accent focus:outline-none focus:ring-2 focus:ring-header-accent/20"
              >
                {departments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>

              <div className="hidden text-sm text-gray-600 md:block">
                {filteredJobs.length} {filteredJobs.length === 1 ? 'posición' : 'posiciones'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Job Listings - Clean Cards */}
      <section className="px-6 py-12 md:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="space-y-4">
            {filteredJobs.map((job) => {
              const isExpanded = expandedJob === job.id

              return (
                <div
                  key={job.id}
                  className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all hover:border-header-accent hover:shadow-lg"
                >
                  {/* Job Header */}
                  <button
                    onClick={() => setExpandedJob(isExpanded ? null : job.id)}
                    className="w-full p-6 text-left"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="mb-2 flex items-center gap-3">
                          <span className="rounded-full bg-header-accent/10 px-3 py-1 text-xs font-medium text-header-accent">
                            {job.department}
                          </span>
                        </div>
                        <h3 className="mb-2 text-xl font-semibold text-gray-900 transition-colors group-hover:text-header-accent">
                          {job.title}
                        </h3>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-1.5">
                            <MapPin size={16} />
                            <span>{job.location}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Clock size={16} />
                            <span>{job.type}</span>
                          </div>
                        </div>
                      </div>

                      <ChevronDown
                        size={24}
                        className={`shrink-0 text-gray-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                      />
                    </div>
                  </button>

                  {/* Expanded Details */}
                  {isExpanded && (
                    <div className="border-t border-gray-100 bg-gray-50 p-6">
                      <div className="space-y-6">
                        {/* Description */}
                        <div>
                          <p className="text-base leading-relaxed text-gray-700">
                            {job.description}
                          </p>
                        </div>

                        {/* Responsibilities */}
                        <div>
                          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-500">
                            Responsabilidades
                          </h4>
                          <ul className="space-y-2">
                            {job.responsibilities.map((item, idx) => (
                              <li key={idx} className="flex gap-3 text-sm text-gray-700">
                                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-header-accent" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Requirements */}
                        <div>
                          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-500">
                            Requisitos
                          </h4>
                          <ul className="space-y-2">
                            {job.requirements.map((item, idx) => (
                              <li key={idx} className="flex gap-3 text-sm text-gray-700">
                                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-header-accent" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Apply Button */}
                        <div className="pt-2">
                          <button
                            onClick={() => handleApply(job.title)}
                            className="group inline-flex items-center gap-2 rounded-full bg-header-accent px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-header-accent/25 transition-all hover:scale-105 hover:bg-header-accent-dark"
                          >
                            Aplicar a esta posición
                            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* No Results */}
          {filteredJobs.length === 0 && (
            <div className="py-20 text-center">
              <Briefcase size={48} className="mx-auto mb-4 text-gray-300" />
              <h3 className="mb-2 text-xl font-semibold text-gray-900">No se encontraron posiciones</h3>
              <p className="text-gray-600">
                Intenta ajustar tus filtros o búsqueda.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Application Modal - Minimalist */}
      {showApplicationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-gray-200 p-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Aplicar</h2>
                <p className="text-sm text-gray-600">{selectedJobTitle}</p>
              </div>
              <button
                onClick={() => setShowApplicationModal(false)}
                className="rounded-full p-2 transition-colors hover:bg-gray-100"
              >
                <X size={24} />
              </button>
            </div>

            {/* Application Form */}
            <form className="p-6">
              <div className="space-y-6">
                {/* Personal Info */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-900">
                      Nombre completo *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 transition-all focus:border-header-accent focus:outline-none focus:ring-2 focus:ring-header-accent/20"
                      placeholder="Juan Pérez"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-900">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 transition-all focus:border-header-accent focus:outline-none focus:ring-2 focus:ring-header-accent/20"
                      placeholder="juan@ejemplo.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-900">
                    Teléfono *
                  </label>
                  <input
                    type="tel"
                    required
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 transition-all focus:border-header-accent focus:outline-none focus:ring-2 focus:ring-header-accent/20"
                    placeholder="+52 938 123 4567"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-900">
                    CV / Currículum *
                  </label>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm transition-all file:mr-4 file:rounded-full file:border-0 file:bg-header-accent/10 file:px-4 file:py-2 file:text-sm file:font-medium file:text-header-accent hover:file:bg-header-accent/20 focus:border-header-accent focus:outline-none focus:ring-2 focus:ring-header-accent/20"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-900">
                    Carta de presentación
                  </label>
                  <textarea
                    rows={4}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 transition-all focus:border-header-accent focus:outline-none focus:ring-2 focus:ring-header-accent/20"
                    placeholder="Cuéntanos por qué te interesa esta posición..."
                  />
                </div>

                {/* Submit */}
                <div className="flex gap-3 border-t border-gray-200 pt-6">
                  <button
                    type="button"
                    onClick={() => setShowApplicationModal(false)}
                    className="flex-1 rounded-full border-2 border-gray-200 px-6 py-3 font-semibold text-gray-900 transition-all hover:bg-gray-50"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    onClick={(e) => {
                      e.preventDefault()
                      setShowApplicationModal(false)
                      alert('¡Aplicación enviada exitosamente!')
                    }}
                    className="flex-1 rounded-full bg-header-accent px-6 py-3 font-semibold text-white shadow-lg shadow-header-accent/25 transition-all hover:scale-105 hover:bg-header-accent-dark"
                  >
                    Enviar aplicación
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
