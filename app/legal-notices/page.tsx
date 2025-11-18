import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Scale,
  Copyright,
  Shield,
  FileText,
  ExternalLink,
  AlertTriangle,
  Globe,
  Building2,
  BookOpen,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
  Award,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Avisos Legales | OTC Petroleum',
  description:
    'Avisos legales, derechos de autor, marcas comerciales y términos de uso del sitio web de OTC Petroleum.',
}

export default function LegalNoticesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden border-b border-header-border bg-gradient-to-br from-header-accent/5 via-white to-cyan-50/30">
        {/* Decorative gradient orbs */}
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-gradient-to-br from-header-accent/10 to-transparent blur-3xl" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-gradient-to-tl from-cyan-400/10 to-transparent blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-header-accent/20 bg-white/80 px-4 py-2 text-sm font-semibold text-header-accent shadow-sm backdrop-blur-sm">
              <Scale size={16} />
              Información Legal
            </div>
            <h1 className="mb-6 bg-gradient-to-r from-header-text via-header-accent to-cyan-600 bg-clip-text text-4xl font-black text-transparent md:text-5xl lg:text-6xl">
              Avisos Legales
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-header-text-secondary md:text-xl">
              Información sobre derechos de autor, marcas comerciales,
              limitaciones de responsabilidad y términos de uso del sitio web de
              OTC Petroleum.
            </p>
            <div className="mt-8 rounded-xl border-l-4 border-yellow-500 bg-gradient-to-r from-yellow-50 to-transparent p-6">
              <div className="flex items-start gap-3">
                <AlertTriangle
                  size={24}
                  className="shrink-0 text-yellow-600"
                />
                <div className="text-left">
                  <p className="text-sm font-semibold text-header-text">
                    Última actualización: Enero 2025
                  </p>
                  <p className="mt-1 text-sm text-header-text-secondary">
                    Por favor, lee estos avisos legales cuidadosamente antes de
                    usar nuestro sitio web o servicios.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* Section 1: Propiedad del Sitio */}
        <section id="section-1" className="mb-12">
          <div className="mb-6 flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-100 to-teal-50">
              <Building2 size={24} className="text-header-accent" />
            </div>
            <div>
              <h2 className="mb-2 text-2xl font-bold text-header-text md:text-3xl">
                Propiedad del Sitio Web
              </h2>
              <p className="text-base text-header-text-secondary">
                Identificación del titular del sitio web
              </p>
            </div>
          </div>
          <div className="space-y-4 rounded-xl border border-header-border bg-white p-6 md:p-8">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="mb-1 text-sm font-semibold text-header-text">
                  Nombre Comercial:
                </p>
                <p className="text-sm text-header-text-secondary">
                  OTC Petroleum Services, S.A. de C.V.
                </p>
              </div>
              <div>
                <p className="mb-1 text-sm font-semibold text-header-text">
                  RFC:
                </p>
                <p className="text-sm text-header-text-secondary">
                  OTC123456ABC
                </p>
              </div>
              <div>
                <p className="mb-1 text-sm font-semibold text-header-text">
                  Domicilio Fiscal:
                </p>
                <p className="text-sm text-header-text-secondary">
                  Av. Industria Petrolera 123, Col. Refinería, 96500 Coatzacoalcos, Veracruz, México
                </p>
              </div>
              <div>
                <p className="mb-1 text-sm font-semibold text-header-text">
                  Sitio Web:
                </p>
                <p className="text-sm text-header-text-secondary">
                  www.otcpetroleum.com
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Derechos de Autor */}
        <section id="section-2" className="mb-12">
          <div className="mb-6 flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-100 to-teal-50">
              <Copyright size={24} className="text-header-accent" />
            </div>
            <div>
              <h2 className="mb-2 text-2xl font-bold text-header-text md:text-3xl">
                Derechos de Autor
              </h2>
              <p className="text-base text-header-text-secondary">
                Protección de contenido y propiedad intelectual
              </p>
            </div>
          </div>
          <div className="space-y-4 rounded-xl border border-header-border bg-white p-6 md:p-8">
            <p className="text-sm leading-relaxed text-header-text-secondary">
              © 2025 OTC Petroleum Services, S.A. de C.V. Todos los derechos
              reservados.
            </p>
            <p className="text-sm leading-relaxed text-header-text-secondary">
              Todo el contenido incluido en este sitio web, tales como textos,
              gráficos, logotipos, iconos, imágenes, clips de audio, descargas
              digitales, compilaciones de datos y software, es propiedad de OTC
              Petroleum o de sus proveedores de contenido y está protegido por
              las leyes de derechos de autor mexicanas e internacionales.
            </p>
            <div className="rounded-lg border-l-4 border-header-accent bg-gradient-to-r from-teal-50 to-transparent p-6">
              <h3 className="mb-3 font-semibold text-header-text">
                Uso Autorizado del Contenido:
              </h3>
              <ul className="space-y-2 text-sm text-header-text-secondary">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-header-accent" />
                  <span>
                    Puedes ver, descargar e imprimir páginas del sitio web para
                    uso personal y no comercial.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-header-accent" />
                  <span>
                    No puedes modificar, reproducir, republicar, distribuir o
                    explotar comercialmente ningún contenido sin autorización
                    escrita.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-header-accent" />
                  <span>
                    Cualquier uso no autorizado puede violar leyes de derechos
                    de autor, marcas comerciales y otras leyes aplicables.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 3: Marcas Comerciales */}
        <section id="section-3" className="mb-12">
          <div className="mb-6 flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-100 to-teal-50">
              <Award size={24} className="text-header-accent" />
            </div>
            <div>
              <h2 className="mb-2 text-2xl font-bold text-header-text md:text-3xl">
                Marcas Comerciales
              </h2>
              <p className="text-base text-header-text-secondary">
                Protección de marcas registradas
              </p>
            </div>
          </div>
          <div className="space-y-4 rounded-xl border border-header-border bg-white p-6 md:p-8">
            <p className="text-sm leading-relaxed text-header-text-secondary">
              OTC Petroleum, el logotipo de OTC Petroleum y otras marcas
              indicadas en nuestro sitio web son marcas comerciales o marcas
              registradas de OTC Petroleum Services, S.A. de C.V. en México y
              otros países.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-header-border bg-gradient-to-br from-gray-50 to-white p-4">
                <h4 className="mb-2 text-sm font-bold text-header-text">
                  Marcas Registradas:
                </h4>
                <ul className="space-y-1 text-sm text-header-text-secondary">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-header-accent" />
                    <span>OTC Petroleum®</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-header-accent" />
                    <span>OTC Training Academy®</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-header-accent" />
                    <span>OTC Certified™</span>
                  </li>
                </ul>
              </div>
              <div className="rounded-lg border border-header-border bg-gradient-to-br from-gray-50 to-white p-4">
                <h4 className="mb-2 text-sm font-bold text-header-text">
                  Uso No Autorizado:
                </h4>
                <p className="text-sm leading-relaxed text-header-text-secondary">
                  El uso de nuestras marcas comerciales sin autorización expresa
                  por escrito está estrictamente prohibido y puede constituir una
                  infracción de marca.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Limitación de Responsabilidad */}
        <section id="section-4" className="mb-12">
          <div className="mb-6 flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-100 to-red-50">
              <Shield size={24} className="text-red-600" />
            </div>
            <div>
              <h2 className="mb-2 text-2xl font-bold text-header-text md:text-3xl">
                Limitación de Responsabilidad
              </h2>
              <p className="text-base text-header-text-secondary">
                Exclusiones y limitaciones de garantías
              </p>
            </div>
          </div>
          <div className="space-y-4 rounded-xl border border-red-200 bg-gradient-to-br from-red-50/50 to-white p-6 md:p-8">
            <div className="rounded-lg border-l-4 border-red-500 bg-gradient-to-r from-red-50 to-transparent p-6">
              <h3 className="mb-3 flex items-center gap-2 font-semibold text-header-text">
                <AlertTriangle size={20} className="text-red-600" />
                Advertencia Importante
              </h3>
              <p className="mb-4 text-sm leading-relaxed text-header-text-secondary">
                El contenido de este sitio web se proporciona "tal cual" y "según
                disponibilidad" sin garantías de ningún tipo, ya sean expresas o
                implícitas.
              </p>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold text-header-text">
                OTC Petroleum no se hace responsable de:
              </h4>
              <ul className="space-y-2 text-sm text-header-text-secondary">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />
                  <span>
                    Errores, inexactitudes o imprecisiones en el contenido del
                    sitio web
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />
                  <span>
                    Daños personales o de propiedad derivados del acceso o uso
                    del sitio web
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />
                  <span>
                    Acceso no autorizado o alteración de transmisiones o datos
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />
                  <span>
                    Declaraciones o conductas de terceros en el sitio web
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />
                  <span>
                    Virus u otros códigos dañinos obtenidos del sitio web
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />
                  <span>
                    Interrupciones o errores en la transmisión del sitio web
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 5: Enlaces Externos */}
        <section id="section-5" className="mb-12">
          <div className="mb-6 flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-100 to-teal-50">
              <ExternalLink size={24} className="text-header-accent" />
            </div>
            <div>
              <h2 className="mb-2 text-2xl font-bold text-header-text md:text-3xl">
                Enlaces a Sitios de Terceros
              </h2>
              <p className="text-base text-header-text-secondary">
                Responsabilidad sobre enlaces externos
              </p>
            </div>
          </div>
          <div className="space-y-4 rounded-xl border border-header-border bg-white p-6 md:p-8">
            <p className="text-sm leading-relaxed text-header-text-secondary">
              Nuestro sitio web puede contener enlaces a sitios web de terceros
              que no son propiedad ni están controlados por OTC Petroleum.
            </p>
            <div className="rounded-lg border border-header-border bg-gradient-to-br from-gray-50 to-white p-6">
              <h4 className="mb-3 font-semibold text-header-text">
                Política de Enlaces Externos:
              </h4>
              <ul className="space-y-2 text-sm text-header-text-secondary">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-header-accent" />
                  <span>
                    No tenemos control sobre el contenido, políticas de
                    privacidad o prácticas de sitios de terceros.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-header-accent" />
                  <span>
                    No asumimos responsabilidad por el contenido o las prácticas
                    de sitios web de terceros.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-header-accent" />
                  <span>
                    La inclusión de enlaces no implica nuestra aprobación o
                    recomendación de dichos sitios.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-header-accent" />
                  <span>
                    Recomendamos leer las políticas de privacidad y términos de
                    uso de cualquier sitio de terceros que visites.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 6: Contenido Generado por Usuarios */}
        <section id="section-6" className="mb-12">
          <div className="mb-6 flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-100 to-teal-50">
              <FileText size={24} className="text-header-accent" />
            </div>
            <div>
              <h2 className="mb-2 text-2xl font-bold text-header-text md:text-3xl">
                Contenido Generado por Usuarios
              </h2>
              <p className="text-base text-header-text-secondary">
                Responsabilidades sobre contenido de terceros
              </p>
            </div>
          </div>
          <div className="space-y-4 rounded-xl border border-header-border bg-white p-6 md:p-8">
            <p className="text-sm leading-relaxed text-header-text-secondary">
              Nuestro sitio web puede permitir que los usuarios envíen
              comentarios, reseñas, opiniones u otro contenido.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-green-200 bg-gradient-to-br from-green-50 to-white p-4">
                <h4 className="mb-2 flex items-center gap-2 text-sm font-bold text-header-text">
                  <Shield size={16} className="text-green-600" />
                  Tus Responsabilidades:
                </h4>
                <ul className="space-y-1 text-sm text-header-text-secondary">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green-600" />
                    <span>Eres responsable de tu contenido</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green-600" />
                    <span>No publicar contenido ilegal u ofensivo</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green-600" />
                    <span>No violar derechos de terceros</span>
                  </li>
                </ul>
              </div>
              <div className="rounded-lg border border-blue-200 bg-gradient-to-br from-blue-50 to-white p-4">
                <h4 className="mb-2 flex items-center gap-2 text-sm font-bold text-header-text">
                  <Award size={16} className="text-blue-600" />
                  Nuestros Derechos:
                </h4>
                <ul className="space-y-1 text-sm text-header-text-secondary">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                    <span>Moderar o eliminar contenido</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                    <span>No garantizamos la exactitud</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                    <span>Uso de tu contenido publicado</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 7: Jurisdicción y Ley Aplicable */}
        <section id="section-7" className="mb-12">
          <div className="mb-6 flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-100 to-teal-50">
              <Globe size={24} className="text-header-accent" />
            </div>
            <div>
              <h2 className="mb-2 text-2xl font-bold text-header-text md:text-3xl">
                Jurisdicción y Ley Aplicable
              </h2>
              <p className="text-base text-header-text-secondary">
                Marco legal que rige estos avisos
              </p>
            </div>
          </div>
          <div className="space-y-4 rounded-xl border border-header-border bg-white p-6 md:p-8">
            <p className="text-sm leading-relaxed text-header-text-secondary">
              Estos avisos legales se rigen por las leyes de los Estados Unidos
              Mexicanos. Cualquier disputa relacionada con estos avisos estará
              sujeta a la jurisdicción exclusiva de los tribunales competentes de
              Coatzacoalcos, Veracruz, México.
            </p>
            <div className="rounded-lg border border-header-border bg-gradient-to-br from-gray-50 to-white p-6">
              <h4 className="mb-3 font-semibold text-header-text">
                Normativas Aplicables:
              </h4>
              <ul className="space-y-2 text-sm text-header-text-secondary">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-header-accent" />
                  <span>
                    Ley Federal del Derecho de Autor de México
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-header-accent" />
                  <span>Ley de Propiedad Industrial de México</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-header-accent" />
                  <span>
                    Ley Federal de Protección de Datos Personales en Posesión de
                    Particulares
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-header-accent" />
                  <span>Código Civil Federal</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-header-accent" />
                  <span>Código de Comercio</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 8: Modificaciones a los Avisos Legales */}
        <section id="section-8" className="mb-12">
          <div className="mb-6 flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-100 to-teal-50">
              <BookOpen size={24} className="text-header-accent" />
            </div>
            <div>
              <h2 className="mb-2 text-2xl font-bold text-header-text md:text-3xl">
                Modificaciones
              </h2>
              <p className="text-base text-header-text-secondary">
                Actualizaciones a los avisos legales
              </p>
            </div>
          </div>
          <div className="space-y-4 rounded-xl border border-header-border bg-white p-6 md:p-8">
            <p className="text-sm leading-relaxed text-header-text-secondary">
              OTC Petroleum se reserva el derecho de modificar estos avisos
              legales en cualquier momento sin previo aviso. Es tu
              responsabilidad revisar periódicamente estos avisos para estar al
              tanto de cualquier cambio.
            </p>
            <div className="rounded-lg border-l-4 border-blue-500 bg-gradient-to-r from-blue-50 to-transparent p-6">
              <h4 className="mb-2 flex items-center gap-2 font-semibold text-header-text">
                <AlertTriangle size={18} className="text-blue-600" />
                Importante
              </h4>
              <p className="text-sm leading-relaxed text-header-text-secondary">
                El uso continuado del sitio web después de cualquier
                modificación constituye tu aceptación de los nuevos términos. Si
                no estás de acuerdo con los cambios, debes dejar de usar el
                sitio web inmediatamente.
              </p>
            </div>
          </div>
        </section>

        {/* Contact CTA Section */}
        <div className="mt-16 overflow-hidden rounded-2xl border border-header-border bg-gradient-to-br from-header-accent/5 via-white to-cyan-50/30 p-8 md:p-10">
          <div className="mb-6 text-center">
            <h2 className="mb-3 text-2xl font-bold text-header-text md:text-3xl">
              ¿Preguntas Legales?
            </h2>
            <p className="mx-auto max-w-2xl text-base text-header-text-secondary">
              Si tienes preguntas sobre estos avisos legales o necesitas
              información adicional, no dudes en contactarnos.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <a
              href="mailto:legal@otcpetroleum.com"
              className="flex items-center gap-3 rounded-xl border border-header-border bg-white p-4 transition-all hover:border-header-accent hover:shadow-md"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-teal-100 to-teal-50">
                <Mail size={20} className="text-header-accent" />
              </div>
              <div>
                <p className="text-xs font-semibold text-header-text-secondary">
                  Correo Legal
                </p>
                <p className="text-sm font-bold text-header-accent">
                  legal@otcpetroleum.com
                </p>
              </div>
            </a>
            <a
              href="tel:+529211234567"
              className="flex items-center gap-3 rounded-xl border border-header-border bg-white p-4 transition-all hover:border-header-accent hover:shadow-md"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-teal-100 to-teal-50">
                <Phone size={20} className="text-header-accent" />
              </div>
              <div>
                <p className="text-xs font-semibold text-header-text-secondary">
                  Teléfono
                </p>
                <p className="text-sm font-bold text-header-accent">
                  +52 (921) 123-4567
                </p>
              </div>
            </a>
            <div className="flex items-center gap-3 rounded-xl border border-header-border bg-white p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-teal-100 to-teal-50">
                <MapPin size={20} className="text-header-accent" />
              </div>
              <div>
                <p className="text-xs font-semibold text-header-text-secondary">
                  Ubicación
                </p>
                <p className="text-sm font-bold text-header-text">
                  Coatzacoalcos, Ver.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Links */}
        <div className="mt-12 rounded-xl border border-header-border bg-white p-6 md:p-8">
          <h3 className="mb-4 text-lg font-bold text-header-text">
            Documentos Relacionados
          </h3>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            <Link
              href="/privacy"
              className="group flex items-center justify-between rounded-lg border border-header-border bg-gradient-to-br from-gray-50 to-white p-4 transition-all hover:border-header-accent hover:shadow-md"
            >
              <span className="text-sm font-semibold text-header-text">
                Política de Privacidad
              </span>
              <ChevronRight
                size={18}
                className="text-header-text-secondary transition-transform group-hover:translate-x-1 group-hover:text-header-accent"
              />
            </Link>
            <Link
              href="/terms"
              className="group flex items-center justify-between rounded-lg border border-header-border bg-gradient-to-br from-gray-50 to-white p-4 transition-all hover:border-header-accent hover:shadow-md"
            >
              <span className="text-sm font-semibold text-header-text">
                Términos y Condiciones
              </span>
              <ChevronRight
                size={18}
                className="text-header-text-secondary transition-transform group-hover:translate-x-1 group-hover:text-header-accent"
              />
            </Link>
            <Link
              href="/cookies"
              className="group flex items-center justify-between rounded-lg border border-header-border bg-gradient-to-br from-gray-50 to-white p-4 transition-all hover:border-header-accent hover:shadow-md"
            >
              <span className="text-sm font-semibold text-header-text">
                Política de Cookies
              </span>
              <ChevronRight
                size={18}
                className="text-header-text-secondary transition-transform group-hover:translate-x-1 group-hover:text-header-accent"
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
