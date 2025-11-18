import { AlertCircle, Clock, Database, Eye, FileText, Lock, Mail, MapPin, Phone, Shield, Users } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'

export const metadata: Metadata = {
  title: 'Política de Privacidad | OTC Petroleum',
  description: 'Conoce cómo protegemos y manejamos tu información personal en OTC Petroleum',
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-teal-50">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]" />
        <div className="absolute right-0 top-0 h-[500px] w-[500px] bg-gradient-to-br from-header-accent/5 to-transparent blur-3xl" />

        <div className="relative mx-auto w-full max-w-4xl px-6 py-16 text-center md:px-8 md:py-24">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-teal-100 px-4 py-2 text-sm font-medium text-header-accent">
            <Shield size={16} />
            <span>Política de Privacidad</span>
          </div>

          <h1 className="mb-4 text-4xl font-bold tracking-tight text-header-text md:text-5xl lg:text-6xl">
            Tu privacidad es nuestra{' '}
            <span className="bg-gradient-to-r from-header-accent to-cyan-600 bg-clip-text text-transparent">
              prioridad
            </span>
          </h1>

          <p className="mb-6 text-lg text-header-text-secondary md:text-xl">
            En OTC Petroleum nos comprometemos a proteger y respetar tu privacidad. Esta política explica cómo recopilamos,
            usamos y protegemos tu información personal.
          </p>

          <div className="flex items-center justify-center gap-2 text-sm text-header-text-secondary">
            <Clock size={16} />
            <span>Última actualización: 29 de Octubre, 2025</span>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto w-full max-w-4xl px-6 md:px-8">
          {/* Quick Summary Cards */}
          <div className="mb-12 grid gap-4 md:grid-cols-3">
            {[
              {
                icon: Lock,
                title: 'Datos Seguros',
                description: 'Encriptación SSL/TLS en todas las comunicaciones'
              },
              {
                icon: Eye,
                title: 'Transparencia Total',
                description: 'Información clara sobre el uso de tus datos'
              },
              {
                icon: Shield,
                title: 'Tus Derechos',
                description: 'Control completo sobre tu información personal'
              }
            ].map((item, index) => {
              const Icon = item.icon
              return (
                <div key={index} className="rounded-xl border border-header-border bg-gradient-to-br from-gray-50 to-white p-6">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-teal-100 to-teal-50">
                    <Icon size={20} className="text-header-accent" />
                  </div>
                  <h3 className="mb-2 text-sm font-bold text-header-text">{item.title}</h3>
                  <p className="text-xs text-header-text-secondary">{item.description}</p>
                </div>
              )
            })}
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none">
            {/* Section 1 */}
            <div className="mb-12">
              <div className="mb-6 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-100 to-teal-50">
                  <FileText size={24} className="text-header-accent" />
                </div>
                <div>
                  <h2 className="mb-2 text-2xl font-bold text-header-text">1. Información que Recopilamos</h2>
                  <p className="text-base text-header-text-secondary">
                    Recopilamos diferentes tipos de información para brindarte nuestros servicios de manera efectiva.
                  </p>
                </div>
              </div>

              <div className="space-y-6 pl-16">
                <div className="rounded-lg border border-header-border bg-gray-50 p-6">
                  <h3 className="mb-3 text-lg font-semibold text-header-text">Información que nos proporcionas directamente:</h3>
                  <ul className="space-y-2 text-base text-header-text-secondary">
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-header-accent" />
                      <span><strong className="text-header-text">Datos de contacto:</strong> nombre, correo electrónico, teléfono, dirección</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-header-accent" />
                      <span><strong className="text-header-text">Información de la empresa:</strong> nombre de la empresa, puesto, sector industrial</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-header-accent" />
                      <span><strong className="text-header-text">Datos de cuenta:</strong> credenciales de acceso, preferencias de usuario</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-header-accent" />
                      <span><strong className="text-header-text">Información de cursos:</strong> progreso de capacitación, certificaciones obtenidas</span>
                    </li>
                  </ul>
                </div>

                <div className="rounded-lg border border-header-border bg-gray-50 p-6">
                  <h3 className="mb-3 text-lg font-semibold text-header-text">Información recopilada automáticamente:</h3>
                  <ul className="space-y-2 text-base text-header-text-secondary">
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-header-accent" />
                      <span><strong className="text-header-text">Datos de navegación:</strong> páginas visitadas, tiempo de sesión, clics</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-header-accent" />
                      <span><strong className="text-header-text">Información del dispositivo:</strong> tipo de dispositivo, sistema operativo, navegador</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-header-accent" />
                      <span><strong className="text-header-text">Dirección IP:</strong> ubicación aproximada y proveedor de internet</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-header-accent" />
                      <span><strong className="text-header-text">Cookies:</strong> preferencias y análisis de uso del sitio</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div className="mb-12">
              <div className="mb-6 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-100 to-teal-50">
                  <Database size={24} className="text-header-accent" />
                </div>
                <div>
                  <h2 className="mb-2 text-2xl font-bold text-header-text">2. Cómo Usamos Tu Información</h2>
                  <p className="text-base text-header-text-secondary">
                    Utilizamos tu información para prestarte servicios de calidad y mejorar tu experiencia.
                  </p>
                </div>
              </div>

              <div className="space-y-4 pl-16">
                <div className="rounded-lg border-l-4 border-header-accent bg-gradient-to-r from-teal-50 to-transparent p-6">
                  <h3 className="mb-2 font-semibold text-header-text">Prestación de servicios:</h3>
                  <p className="text-sm text-header-text-secondary">
                    Para procesar solicitudes de certificación, proporcionar acceso a cursos de capacitación, gestionar tu cuenta
                    y comunicarnos contigo sobre nuestros servicios.
                  </p>
                </div>

                <div className="rounded-lg border-l-4 border-header-accent bg-gradient-to-r from-teal-50 to-transparent p-6">
                  <h3 className="mb-2 font-semibold text-header-text">Mejora de servicios:</h3>
                  <p className="text-sm text-header-text-secondary">
                    Analizar el uso de la plataforma, identificar tendencias, personalizar tu experiencia y desarrollar nuevas
                    funcionalidades.
                  </p>
                </div>

                <div className="rounded-lg border-l-4 border-header-accent bg-gradient-to-r from-teal-50 to-transparent p-6">
                  <h3 className="mb-2 font-semibold text-header-text">Comunicación:</h3>
                  <p className="text-sm text-header-text-secondary">
                    Enviar notificaciones sobre el estado de tus servicios, actualizaciones importantes, ofertas especiales y
                    boletines informativos (puedes cancelar la suscripción en cualquier momento).
                  </p>
                </div>

                <div className="rounded-lg border-l-4 border-header-accent bg-gradient-to-r from-teal-50 to-transparent p-6">
                  <h3 className="mb-2 font-semibold text-header-text">Seguridad y cumplimiento:</h3>
                  <p className="text-sm text-header-text-secondary">
                    Proteger nuestros sistemas, prevenir fraudes, cumplir con obligaciones legales y mantener registros de
                    certificaciones según normativas aplicables.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 3 */}
            <div className="mb-12">
              <div className="mb-6 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-100 to-teal-50">
                  <Users size={24} className="text-header-accent" />
                </div>
                <div>
                  <h2 className="mb-2 text-2xl font-bold text-header-text">3. Compartir Tu Información</h2>
                  <p className="text-base text-header-text-secondary">
                    Solo compartimos tu información en circunstancias específicas y con tu consentimiento.
                  </p>
                </div>
              </div>

              <div className="pl-16">
                <div className="space-y-3 text-base text-header-text-secondary">
                  <p><strong className="text-header-text">Proveedores de servicios:</strong> Compartimos datos con terceros que nos ayudan a operar nuestra plataforma (hosting, procesamiento de pagos, envío de emails), todos bajo estrictos acuerdos de confidencialidad.</p>

                  <p><strong className="text-header-text">Organismos certificadores:</strong> Para validar y emitir certificaciones reconocidas, compartimos información necesaria con STPS y otros organismos autorizados.</p>

                  <p><strong className="text-header-text">Requisitos legales:</strong> Podemos divulgar información si la ley lo requiere, en respuesta a procesos legales o para proteger nuestros derechos y los de otros usuarios.</p>

                  <p><strong className="text-header-text">Nunca vendemos:</strong> No vendemos, alquilamos ni comercializamos tu información personal a terceros con fines de marketing.</p>
                </div>
              </div>
            </div>

            {/* Section 4 */}
            <div className="mb-12">
              <div className="mb-6 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-100 to-teal-50">
                  <Lock size={24} className="text-header-accent" />
                </div>
                <div>
                  <h2 className="mb-2 text-2xl font-bold text-header-text">4. Seguridad de Datos</h2>
                  <p className="text-base text-header-text-secondary">
                    Implementamos medidas técnicas y organizativas para proteger tu información.
                  </p>
                </div>
              </div>

              <div className="pl-16">
                <div className="grid gap-4 md:grid-cols-2">
                  {[
                    { title: 'Encriptación SSL/TLS', desc: 'Todas las comunicaciones están cifradas' },
                    { title: 'Firewalls avanzados', desc: 'Protección contra accesos no autorizados' },
                    { title: 'Backups regulares', desc: 'Respaldos diarios de toda la información' },
                    { title: 'Acceso restringido', desc: 'Solo personal autorizado puede acceder' },
                    { title: 'Monitoreo continuo', desc: 'Vigilancia 24/7 de actividades sospechosas' },
                    { title: 'Auditorías de seguridad', desc: 'Revisiones periódicas por expertos' }
                  ].map((item, index) => (
                    <div key={index} className="rounded-lg border border-header-border bg-white p-4">
                      <h4 className="mb-1 text-sm font-semibold text-header-text">{item.title}</h4>
                      <p className="text-xs text-header-text-secondary">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Section 5 */}
            <div className="mb-12">
              <div className="mb-6 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-100 to-teal-50">
                  <Shield size={24} className="text-header-accent" />
                </div>
                <div>
                  <h2 className="mb-2 text-2xl font-bold text-header-text">5. Tus Derechos</h2>
                  <p className="text-base text-header-text-secondary">
                    Tienes control total sobre tu información personal y cómo la utilizamos.
                  </p>
                </div>
              </div>

              <div className="pl-16">
                <div className="space-y-4">
                  {[
                    {
                      right: 'Derecho de acceso',
                      description: 'Solicitar una copia de toda la información personal que tenemos sobre ti'
                    },
                    {
                      right: 'Derecho de rectificación',
                      description: 'Corregir información inexacta o incompleta en tu perfil'
                    },
                    {
                      right: 'Derecho de eliminación',
                      description: 'Solicitar la eliminación de tu cuenta y datos personales'
                    },
                    {
                      right: 'Derecho de portabilidad',
                      description: 'Recibir tus datos en un formato estructurado y de uso común'
                    },
                    {
                      right: 'Derecho de oposición',
                      description: 'Oponerte al procesamiento de tus datos para ciertos fines'
                    },
                    {
                      right: 'Derecho a retirar consentimiento',
                      description: 'Retirar tu consentimiento para el procesamiento de datos en cualquier momento'
                    }
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-3 rounded-lg border border-header-border bg-gray-50 p-4">
                      <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-header-accent to-cyan-600">
                        <span className="text-xs font-bold text-white">{index + 1}</span>
                      </div>
                      <div>
                        <h4 className="mb-1 text-sm font-semibold text-header-text">{item.right}</h4>
                        <p className="text-xs text-header-text-secondary">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-lg border-2 border-header-accent bg-teal-50 p-6">
                  <h4 className="mb-2 flex items-center gap-2 text-base font-bold text-header-text">
                    <AlertCircle size={20} className="text-header-accent" />
                    ¿Cómo ejercer tus derechos?
                  </h4>
                  <p className="text-sm text-header-text-secondary">
                    Para ejercer cualquiera de estos derechos, envíanos un correo a{' '}
                    <a href="mailto:privacidad@otcpetroleum.com" className="font-semibold text-header-accent hover:underline">
                      privacidad@otcpetroleum.com
                    </a>{' '}
                    con tu solicitud. Responderemos en un plazo máximo de 20 días hábiles.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 6 */}
            <div className="mb-12">
              <div className="mb-6 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-100 to-teal-50">
                  <Clock size={24} className="text-header-accent" />
                </div>
                <div>
                  <h2 className="mb-2 text-2xl font-bold text-header-text">6. Retención de Datos</h2>
                  <p className="text-base text-header-text-secondary">
                    Conservamos tu información solo durante el tiempo necesario.
                  </p>
                </div>
              </div>

              <div className="pl-16 text-base text-header-text-secondary">
                <p className="mb-4">
                  Mantenemos tu información personal mientras tu cuenta esté activa o sea necesaria para prestarte servicios.
                  También podemos retener y usar tu información según sea necesario para:
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-header-accent" />
                    <span>Cumplir con obligaciones legales (registros de certificaciones por 5 años mínimo)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-header-accent" />
                    <span>Resolver disputas y hacer cumplir nuestros acuerdos</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-header-accent" />
                    <span>Prevenir fraudes y abusos</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 7 */}
            <div className="mb-12">
              <div className="mb-6 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-100 to-teal-50">
                  <FileText size={24} className="text-header-accent" />
                </div>
                <div>
                  <h2 className="mb-2 text-2xl font-bold text-header-text">7. Cambios a esta Política</h2>
                  <p className="text-base text-header-text-secondary">
                    Podemos actualizar esta política ocasionalmente para reflejar cambios en nuestras prácticas.
                  </p>
                </div>
              </div>

              <div className="pl-16 text-base text-header-text-secondary">
                <p>
                  Te notificaremos sobre cambios significativos publicando la nueva política en esta página y actualizando la
                  fecha de "última actualización". Si los cambios son sustanciales, también te enviaremos un aviso por correo
                  electrónico. Te recomendamos revisar esta política periódicamente.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-teal-50 py-16 md:py-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]" />

        <div className="relative mx-auto w-full max-w-4xl px-6 md:px-8">
          <div className="rounded-2xl border border-header-border bg-white/80 p-8 text-center backdrop-blur-xl md:p-12">
            <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-100 to-teal-50">
              <Mail size={32} className="text-header-accent" />
            </div>

            <h2 className="mb-4 text-2xl font-bold text-header-text md:text-3xl">
              ¿Tienes Preguntas sobre tu Privacidad?
            </h2>

            <p className="mb-8 text-base text-header-text-secondary md:text-lg">
              Estamos aquí para ayudarte. Contáctanos si tienes alguna duda sobre cómo manejamos tu información.
            </p>

            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-3">
                <a
                  href="mailto:privacidad@otcpetroleum.com"
                  className="flex items-center justify-center gap-2 rounded-lg border border-header-border bg-white p-4 text-sm font-medium text-header-text transition-all hover:border-header-accent hover:bg-gray-50"
                >
                  <Mail size={18} className="text-header-accent" />
                  <span>privacidad@otcpetroleum.com</span>
                </a>

                <a
                  href="tel:+525512345678"
                  className="flex items-center justify-center gap-2 rounded-lg border border-header-border bg-white p-4 text-sm font-medium text-header-text transition-all hover:border-header-accent hover:bg-gray-50"
                >
                  <Phone size={18} className="text-header-accent" />
                  <span>+52 55 1234 5678</span>
                </a>

                <div className="flex items-center justify-center gap-2 rounded-lg border border-header-border bg-white p-4 text-sm font-medium text-header-text">
                  <MapPin size={18} className="text-header-accent" />
                  <span>CDMX, México</span>
                </div>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-header-accent to-cyan-600 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-header-accent/30 transition-all hover:scale-105 hover:shadow-xl hover:shadow-header-accent/40"
              >
                Contáctanos
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related Links */}
      <section className="bg-white py-12">
        <div className="mx-auto w-full max-w-4xl px-6 md:px-8">
          <h3 className="mb-6 text-center text-lg font-semibold text-header-text">Documentos Relacionados</h3>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/terms"
              className="rounded-full border border-header-border bg-white px-4 py-2 text-sm font-medium text-header-text transition-all hover:border-header-accent hover:bg-gray-50"
            >
              Términos y Condiciones
            </Link>
            <Link
              href="/cookies"
              className="rounded-full border border-header-border bg-white px-4 py-2 text-sm font-medium text-header-text transition-all hover:border-header-accent hover:bg-gray-50"
            >
              Política de Cookies
            </Link>
            <Link
              href="/security"
              className="rounded-full border border-header-border bg-white px-4 py-2 text-sm font-medium text-header-text transition-all hover:border-header-accent hover:bg-gray-50"
            >
              Seguridad
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
