import React from 'react'
import Link from 'next/link'
import { FileText, Mail, Phone, MapPin, Clock, Shield, AlertCircle, CheckCircle2, XCircle, Scale, Users, CreditCard, BookOpen } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Términos y Condiciones | OTC Petroleum',
  description: 'Lee nuestros términos y condiciones de uso de la plataforma y servicios de OTC Petroleum',
}

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-teal-50">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]" />
        <div className="absolute right-0 top-0 h-[500px] w-[500px] bg-gradient-to-br from-header-accent/5 to-transparent blur-3xl" />

        <div className="relative mx-auto w-full max-w-4xl px-6 py-16 text-center md:px-8 md:py-24">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-teal-100 px-4 py-2 text-sm font-medium text-header-accent">
            <FileText size={16} />
            <span>Términos y Condiciones</span>
          </div>

          <h1 className="mb-4 text-4xl font-bold tracking-tight text-header-text md:text-5xl lg:text-6xl">
            Términos de{' '}
            <span className="bg-gradient-to-r from-header-accent to-cyan-600 bg-clip-text text-transparent">
              Uso y Servicio
            </span>
          </h1>

          <p className="mb-6 text-lg text-header-text-secondary md:text-xl">
            Al acceder y utilizar los servicios de OTC Petroleum, aceptas cumplir con estos términos y condiciones.
            Por favor, léelos cuidadosamente.
          </p>

          <div className="flex items-center justify-center gap-2 text-sm text-header-text-secondary">
            <Clock size={16} />
            <span>Última actualización: 29 de Octubre, 2025</span>
          </div>
        </div>
      </section>

      {/* Important Notice */}
      <section className="bg-white py-8">
        <div className="mx-auto w-full max-w-4xl px-6 md:px-8">
          <div className="rounded-xl border-2 border-yellow-300 bg-yellow-50 p-6">
            <div className="flex items-start gap-4">
              <AlertCircle size={24} className="mt-1 shrink-0 text-yellow-600" />
              <div>
                <h3 className="mb-2 text-lg font-bold text-yellow-900">Aviso Importante</h3>
                <p className="text-sm text-yellow-800">
                  Estos términos constituyen un acuerdo legal vinculante entre tú y OTC Petroleum. Si no estás de acuerdo
                  con alguna parte de estos términos, no debes utilizar nuestros servicios. Al crear una cuenta o utilizar
                  nuestra plataforma, confirmas que has leído, entendido y aceptado estos términos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto w-full max-w-4xl px-6 md:px-8">
          {/* Quick Navigation */}
          <div className="mb-12 rounded-xl border border-header-border bg-gradient-to-br from-gray-50 to-white p-6">
            <h3 className="mb-4 text-lg font-bold text-header-text">Contenido</h3>
            <div className="grid gap-2 text-sm md:grid-cols-2">
              {[
                '1. Definiciones',
                '2. Aceptación de Términos',
                '3. Uso de la Plataforma',
                '4. Cuentas de Usuario',
                '5. Servicios Ofrecidos',
                '6. Certificaciones',
                '7. Propiedad Intelectual',
                '8. Pagos y Facturación',
                '9. Cancelación y Reembolsos',
                '10. Limitación de Responsabilidad',
                '11. Modificaciones',
                '12. Ley Aplicable'
              ].map((item, index) => (
                <a
                  key={index}
                  href={`#section-${index + 1}`}
                  className="rounded-lg p-2 text-header-text transition-colors hover:bg-teal-50 hover:text-header-accent"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none">
            {/* Section 1 */}
            <div id="section-1" className="mb-12 scroll-mt-24">
              <div className="mb-6 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-100 to-teal-50">
                  <BookOpen size={24} className="text-header-accent" />
                </div>
                <div>
                  <h2 className="mb-2 text-2xl font-bold text-header-text">1. Definiciones</h2>
                  <p className="text-base text-header-text-secondary">
                    Términos clave utilizados en este documento:
                  </p>
                </div>
              </div>

              <div className="pl-16">
                <div className="space-y-3 rounded-lg border border-header-border bg-gray-50 p-6">
                  <div>
                    <strong className="text-header-text">"Plataforma":</strong>
                    <span className="text-header-text-secondary"> se refiere al sitio web, aplicaciones móviles y todos los servicios en línea ofrecidos por OTC Petroleum.</span>
                  </div>
                  <div>
                    <strong className="text-header-text">"Usuario":</strong>
                    <span className="text-header-text-secondary"> cualquier persona o entidad que accede o utiliza nuestra Plataforma.</span>
                  </div>
                  <div>
                    <strong className="text-header-text">"Servicios":</strong>
                    <span className="text-header-text-secondary"> incluye cursos de capacitación, certificaciones, inspecciones, asesorías y cualquier otro servicio proporcionado por OTC Petroleum.</span>
                  </div>
                  <div>
                    <strong className="text-header-text">"Contenido":</strong>
                    <span className="text-header-text-secondary"> todo el material disponible en la Plataforma, incluyendo textos, videos, imágenes, software y documentos.</span>
                  </div>
                  <div>
                    <strong className="text-header-text">"Cuenta":</strong>
                    <span className="text-header-text-secondary"> el perfil de usuario creado para acceder a los Servicios.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div id="section-2" className="mb-12 scroll-mt-24">
              <div className="mb-6 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-100 to-teal-50">
                  <CheckCircle2 size={24} className="text-header-accent" />
                </div>
                <div>
                  <h2 className="mb-2 text-2xl font-bold text-header-text">2. Aceptación de Términos</h2>
                  <p className="text-base text-header-text-secondary">
                    Cómo y cuándo entran en vigor estos términos.
                  </p>
                </div>
              </div>

              <div className="pl-16 space-y-4 text-base text-header-text-secondary">
                <p>
                  Al utilizar nuestra Plataforma, confirmas que:
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="mt-1 shrink-0 text-header-accent" />
                    <span>Tienes al menos 18 años de edad o la mayoría de edad legal en tu jurisdicción</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="mt-1 shrink-0 text-header-accent" />
                    <span>Tienes la capacidad legal para celebrar un contrato vinculante</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="mt-1 shrink-0 text-header-accent" />
                    <span>Has leído y entendido estos términos en su totalidad</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="mt-1 shrink-0 text-header-accent" />
                    <span>Aceptas cumplir con todas las leyes aplicables al usar nuestros Servicios</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 3 */}
            <div id="section-3" className="mb-12 scroll-mt-24">
              <div className="mb-6 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-100 to-teal-50">
                  <Shield size={24} className="text-header-accent" />
                </div>
                <div>
                  <h2 className="mb-2 text-2xl font-bold text-header-text">3. Uso de la Plataforma</h2>
                  <p className="text-base text-header-text-secondary">
                    Reglas y restricciones para el uso apropiado de nuestros servicios.
                  </p>
                </div>
              </div>

              <div className="pl-16 space-y-6">
                <div className="rounded-lg border-l-4 border-green-500 bg-gradient-to-r from-green-50 to-transparent p-6">
                  <h3 className="mb-3 flex items-center gap-2 font-semibold text-header-text">
                    <CheckCircle2 size={20} className="text-green-600" />
                    Usos Permitidos
                  </h3>
                  <ul className="space-y-2 text-sm text-header-text-secondary">
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green-600" />
                      <span>Acceder a cursos y materiales de capacitación para tu desarrollo profesional</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green-600" />
                      <span>Solicitar servicios de certificación e inspección</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green-600" />
                      <span>Compartir tu progreso dentro de tu organización</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green-600" />
                      <span>Comunicarte con nuestro equipo de soporte</span>
                    </li>
                  </ul>
                </div>

                <div className="rounded-lg border-l-4 border-red-500 bg-gradient-to-r from-red-50 to-transparent p-6">
                  <h3 className="mb-3 flex items-center gap-2 font-semibold text-header-text">
                    <XCircle size={20} className="text-red-600" />
                    Usos Prohibidos
                  </h3>
                  <ul className="space-y-2 text-sm text-header-text-secondary">
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />
                      <span>Compartir tus credenciales de acceso con terceros</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />
                      <span>Copiar, reproducir o distribuir el Contenido sin autorización</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />
                      <span>Intentar acceder a áreas restringidas de la Plataforma</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />
                      <span>Usar la Plataforma para actividades ilegales o fraudulentas</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />
                      <span>Realizar ingeniería inversa del software</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />
                      <span>Interferir con la operación normal de la Plataforma</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Section 4 */}
            <div id="section-4" className="mb-12 scroll-mt-24">
              <div className="mb-6 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-100 to-teal-50">
                  <Users size={24} className="text-header-accent" />
                </div>
                <div>
                  <h2 className="mb-2 text-2xl font-bold text-header-text">4. Cuentas de Usuario</h2>
                  <p className="text-base text-header-text-secondary">
                    Responsabilidades relacionadas con tu cuenta y credenciales.
                  </p>
                </div>
              </div>

              <div className="pl-16 space-y-4 text-base text-header-text-secondary">
                <p>
                  <strong className="text-header-text">Creación de cuenta:</strong> Al registrarte, debes proporcionar información
                  precisa, completa y actualizada. Eres responsable de mantener la confidencialidad de tu contraseña.
                </p>
                <p>
                  <strong className="text-header-text">Seguridad:</strong> Debes notificarnos inmediatamente sobre cualquier uso
                  no autorizado de tu cuenta. No seremos responsables de pérdidas causadas por el uso no autorizado de tu cuenta.
                </p>
                <p>
                  <strong className="text-header-text">Suspensión:</strong> Nos reservamos el derecho de suspender o terminar tu
                  cuenta si violas estos términos o si tu conducta es perjudicial para otros usuarios o para nuestra Plataforma.
                </p>
                <div className="rounded-lg border border-yellow-300 bg-yellow-50 p-4">
                  <div className="flex items-start gap-2">
                    <AlertCircle size={18} className="mt-0.5 shrink-0 text-yellow-600" />
                    <p className="text-sm text-yellow-800">
                      <strong>Importante:</strong> Las cuentas son personales e intransferibles. El uso compartido de cuentas
                      puede resultar en la suspensión permanente del servicio.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 5 */}
            <div id="section-5" className="mb-12 scroll-mt-24">
              <div className="mb-6 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-100 to-teal-50">
                  <BookOpen size={24} className="text-header-accent" />
                </div>
                <div>
                  <h2 className="mb-2 text-2xl font-bold text-header-text">5. Servicios Ofrecidos</h2>
                  <p className="text-base text-header-text-secondary">
                    Descripción de los servicios disponibles y sus condiciones.
                  </p>
                </div>
              </div>

              <div className="pl-16 space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  {[
                    {
                      title: 'Cursos de Capacitación',
                      items: ['Acceso durante vigencia de suscripción', 'Materiales descargables incluidos', 'Certificado al completar']
                    },
                    {
                      title: 'Certificaciones',
                      items: ['Validez según normativa aplicable', 'Renovación periódica requerida', 'Auditorías de cumplimiento']
                    },
                    {
                      title: 'Inspecciones',
                      items: ['Programación según disponibilidad', 'Reportes técnicos detallados', 'Seguimiento de recomendaciones']
                    },
                    {
                      title: 'Consultoría',
                      items: ['Asesoría especializada', 'Planes personalizados', 'Soporte continuo']
                    }
                  ].map((service, index) => (
                    <div key={index} className="rounded-lg border border-header-border bg-white p-5">
                      <h4 className="mb-3 font-semibold text-header-text">{service.title}</h4>
                      <ul className="space-y-2">
                        {service.items.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-header-text-secondary">
                            <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-header-accent" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Section 6 */}
            <div id="section-6" className="mb-12 scroll-mt-24">
              <div className="mb-6 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-100 to-teal-50">
                  <Shield size={24} className="text-header-accent" />
                </div>
                <div>
                  <h2 className="mb-2 text-2xl font-bold text-header-text">6. Certificaciones</h2>
                  <p className="text-base text-header-text-secondary">
                    Términos específicos relacionados con certificaciones profesionales.
                  </p>
                </div>
              </div>

              <div className="pl-16 space-y-4 text-base text-header-text-secondary">
                <p>
                  <strong className="text-header-text">Validez:</strong> Las certificaciones emitidas tienen validez según lo
                  establecido por las normas oficiales mexicanas (NOMs) y estándares internacionales aplicables. Es responsabilidad
                  del usuario mantener vigente su certificación mediante renovaciones periódicas.
                </p>
                <p>
                  <strong className="text-header-text">Requisitos:</strong> Para obtener una certificación, debes cumplir con todos
                  los requisitos establecidos, incluyendo asistencia, evaluaciones y prácticas. Los certificados solo se emiten a
                  quienes aprueben satisfactoriamente todas las evaluaciones.
                </p>
                <p>
                  <strong className="text-header-text">Revocación:</strong> Nos reservamos el derecho de revocar certificaciones si
                  se descubre que se obtuvieron mediante fraude, información falsa o si el titular no mantiene los estándares requeridos.
                </p>
              </div>
            </div>

            {/* Section 7 */}
            <div id="section-7" className="mb-12 scroll-mt-24">
              <div className="mb-6 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-100 to-teal-50">
                  <FileText size={24} className="text-header-accent" />
                </div>
                <div>
                  <h2 className="mb-2 text-2xl font-bold text-header-text">7. Propiedad Intelectual</h2>
                  <p className="text-base text-header-text-secondary">
                    Derechos sobre el contenido y materiales de la plataforma.
                  </p>
                </div>
              </div>

              <div className="pl-16 space-y-4 text-base text-header-text-secondary">
                <p>
                  Todo el Contenido disponible en la Plataforma, incluyendo pero no limitado a textos, gráficos, logos, iconos,
                  imágenes, clips de audio, descargas digitales, compilaciones de datos y software, es propiedad de OTC Petroleum
                  o sus proveedores de contenido y está protegido por las leyes de derechos de autor.
                </p>
                <div className="rounded-lg border border-header-border bg-gray-50 p-6">
                  <h4 className="mb-3 font-semibold text-header-text">Licencia Limitada:</h4>
                  <p className="mb-3 text-sm">
                    Te otorgamos una licencia limitada, no exclusiva, no transferible y revocable para:
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-header-accent" />
                      <span>Acceder y usar la Plataforma para fines personales o empresariales internos</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-header-accent" />
                      <span>Descargar materiales de curso para tu uso personal durante la capacitación</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-header-accent" />
                      <span>Imprimir copias individuales de certificados obtenidos</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Section 8 */}
            <div id="section-8" className="mb-12 scroll-mt-24">
              <div className="mb-6 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-100 to-teal-50">
                  <CreditCard size={24} className="text-header-accent" />
                </div>
                <div>
                  <h2 className="mb-2 text-2xl font-bold text-header-text">8. Pagos y Facturación</h2>
                  <p className="text-base text-header-text-secondary">
                    Información sobre precios, métodos de pago y facturación.
                  </p>
                </div>
              </div>

              <div className="pl-16 space-y-4 text-base text-header-text-secondary">
                <p>
                  <strong className="text-header-text">Precios:</strong> Los precios de nuestros servicios están expresados en
                  pesos mexicanos (MXN) y pueden estar sujetos a cambios. Los precios vigentes al momento de tu compra serán los
                  que se te cobren.
                </p>
                <p>
                  <strong className="text-header-text">Métodos de pago:</strong> Aceptamos tarjetas de crédito/débito, transferencias
                  bancarias y otros métodos de pago especificados en la Plataforma. Todos los pagos deben realizarse en la moneda indicada.
                </p>
                <p>
                  <strong className="text-header-text">Facturación:</strong> Emitimos facturas electrónicas conforme a la legislación
                  fiscal mexicana. Debes proporcionar información fiscal correcta al momento de la compra.
                </p>
                <p>
                  <strong className="text-header-text">Suscripciones:</strong> Los servicios de suscripción se renuevan automáticamente
                  a menos que canceles antes de la fecha de renovación. Te notificaremos antes de cada cargo de renovación.
                </p>
              </div>
            </div>

            {/* Section 9 */}
            <div id="section-9" className="mb-12 scroll-mt-24">
              <div className="mb-6 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-100 to-teal-50">
                  <XCircle size={24} className="text-header-accent" />
                </div>
                <div>
                  <h2 className="mb-2 text-2xl font-bold text-header-text">9. Cancelación y Reembolsos</h2>
                  <p className="text-base text-header-text-secondary">
                    Políticas de cancelación y condiciones para solicitar reembolsos.
                  </p>
                </div>
              </div>

              <div className="pl-16 space-y-4">
                <div className="rounded-lg border border-header-border bg-gray-50 p-6">
                  <h4 className="mb-3 font-semibold text-header-text">Política de Reembolso:</h4>
                  <div className="space-y-3 text-sm text-header-text-secondary">
                    <p>
                      <strong className="text-header-text">Cursos en línea:</strong> Puedes solicitar un reembolso completo dentro
                      de los primeros 7 días si has completado menos del 20% del curso.
                    </p>
                    <p>
                      <strong className="text-header-text">Servicios de inspección:</strong> Cancelaciones con más de 48 horas de
                      anticipación: reembolso completo. Menos de 48 horas: cargo del 50%. No shows: sin reembolso.
                    </p>
                    <p>
                      <strong className="text-header-text">Certificaciones:</strong> Una vez iniciado el proceso de certificación,
                      no se otorgan reembolsos excepto en casos de cancelación por parte de OTC Petroleum.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 10 */}
            <div id="section-10" className="mb-12 scroll-mt-24">
              <div className="mb-6 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-100 to-teal-50">
                  <AlertCircle size={24} className="text-header-accent" />
                </div>
                <div>
                  <h2 className="mb-2 text-2xl font-bold text-header-text">10. Limitación de Responsabilidad</h2>
                  <p className="text-base text-header-text-secondary">
                    Limitaciones a nuestra responsabilidad legal.
                  </p>
                </div>
              </div>

              <div className="pl-16 text-base text-header-text-secondary">
                <div className="space-y-4 rounded-lg border border-red-300 bg-red-50 p-6">
                  <p className="font-semibold text-red-900">
                    EN LA MÁXIMA MEDIDA PERMITIDA POR LA LEY:
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />
                      <span>La Plataforma y los Servicios se proporcionan "tal cual" y "según disponibilidad"</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />
                      <span>No garantizamos que la Plataforma esté libre de errores o interrupciones</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />
                      <span>No seremos responsables de daños indirectos, incidentales o consecuentes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />
                      <span>Nuestra responsabilidad total no excederá el monto pagado por ti en los últimos 12 meses</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Section 11 */}
            <div id="section-11" className="mb-12 scroll-mt-24">
              <div className="mb-6 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-100 to-teal-50">
                  <FileText size={24} className="text-header-accent" />
                </div>
                <div>
                  <h2 className="mb-2 text-2xl font-bold text-header-text">11. Modificaciones</h2>
                  <p className="text-base text-header-text-secondary">
                    Cómo actualizamos estos términos y condiciones.
                  </p>
                </div>
              </div>

              <div className="pl-16 space-y-4 text-base text-header-text-secondary">
                <p>
                  Nos reservamos el derecho de modificar estos términos en cualquier momento. Los cambios entrarán en vigor
                  inmediatamente después de su publicación en la Plataforma. Tu uso continuado de la Plataforma después de
                  cualquier modificación constituye tu aceptación de los nuevos términos.
                </p>
                <p>
                  Para cambios significativos, te notificaremos por correo electrónico o mediante un aviso destacado en la
                  Plataforma con al menos 30 días de anticipación.
                </p>
              </div>
            </div>

            {/* Section 12 */}
            <div id="section-12" className="mb-12 scroll-mt-24">
              <div className="mb-6 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-100 to-teal-50">
                  <Scale size={24} className="text-header-accent" />
                </div>
                <div>
                  <h2 className="mb-2 text-2xl font-bold text-header-text">12. Ley Aplicable y Jurisdicción</h2>
                  <p className="text-base text-header-text-secondary">
                    Marco legal que rige estos términos.
                  </p>
                </div>
              </div>

              <div className="pl-16 text-base text-header-text-secondary">
                <p className="mb-4">
                  Estos términos se regirán e interpretarán de acuerdo con las leyes de los Estados Unidos Mexicanos, sin
                  considerar sus disposiciones sobre conflictos de leyes.
                </p>
                <p>
                  Cualquier disputa relacionada con estos términos o tu uso de la Plataforma estará sujeta a la jurisdicción
                  exclusiva de los tribunales competentes de la Ciudad de México, México.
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
              ¿Dudas sobre los Términos?
            </h2>

            <p className="mb-8 text-base text-header-text-secondary md:text-lg">
              Si tienes preguntas sobre estos términos y condiciones, nuestro equipo legal está disponible para ayudarte.
            </p>

            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-3">
                <a
                  href="mailto:legal@otcpetroleum.com"
                  className="flex items-center justify-center gap-2 rounded-lg border border-header-border bg-white p-4 text-sm font-medium text-header-text transition-all hover:border-header-accent hover:bg-gray-50"
                >
                  <Mail size={18} className="text-header-accent" />
                  <span>legal@otcpetroleum.com</span>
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
              href="/privacy"
              className="rounded-full border border-header-border bg-white px-4 py-2 text-sm font-medium text-header-text transition-all hover:border-header-accent hover:bg-gray-50"
            >
              Política de Privacidad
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
