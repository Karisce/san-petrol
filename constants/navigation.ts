/**
 * Navigation Structure
 * Main navigation menus and links
 */

import {
  GraduationCap as _GraduationCap,
  Heart as _Heart,
  TrendingUp as _TrendingUp,
  Award,
  Building2,
  FileCheck,
  Gauge,
  HardHat,
  Leaf,
  type LucideIcon,
  MapPin,
  Microscope,
  Shield,
  Target,
  Users,
  Wrench,
} from 'lucide-react'

export interface MegaMenuItem {
  icon: LucideIcon
  title: string
  description: string
  href: string
}

export interface MegaMenuSection {
  category: string
  items: MegaMenuItem[]
}

export const SERVICES_MENU: MegaMenuSection[] = [
  {
    category: 'Servicios de Pozo',
    items: [
      {
        icon: Gauge,
        title: 'Medición de Hidrocarburos',
        description: 'Pruebas de presión, productividad y separación trifásica',
        href: '/services/hydrocarbon-measurement',
      },
      {
        icon: Wrench,
        title: 'Tubería Flexible (Coiled Tubing)',
        description: 'Limpieza, estimulación y registros hasta 8,200m',
        href: '/services/coiled-tubing',
      },
      {
        icon: HardHat,
        title: 'Inducción Mecánica',
        description: 'Acondicionamiento, limpieza y operaciones especiales',
        href: '/services/mechanical-induction',
      },
      {
        icon: Shield,
        title: 'Línea de Acero (Wireline)',
        description: 'Registros, pruebas de presión y operaciones mecánicas',
        href: '/services/wireline',
      },
    ],
  },
  {
    category: 'Bombeo y Estimulación',
    items: [
      {
        icon: FileCheck,
        title: 'Bombeos Diversos',
        description: 'Hasta 15,000 psi para estimulación y pruebas',
        href: '/services/pumping-services',
      },
      {
        icon: Microscope,
        title: 'Estimulación a Pozos',
        description: 'Productos químicos, ácidos y solventes especializados',
        href: '/services/well-stimulation',
      },
      {
        icon: Target,
        title: 'Inyección de Químicos',
        description: 'Control de corrosión, incrustaciones e hidratos',
        href: '/services/chemical-injection',
      },
      {
        icon: Wrench,
        title: 'Flush By',
        description: 'Reacondicionamiento y limpieza de pozos',
        href: '/services/flush-by',
      },
    ],
  },
  {
    category: 'Equipos y Servicios Especializados',
    items: [
      {
        icon: Building2,
        title: 'Unidades Mezcladoras',
        description: 'Bulk y Batch Mixer para cementación',
        href: '/services/mixing-units',
      },
      {
        icon: Gauge,
        title: 'Aceite Caliente',
        description: 'Calentamiento de fluidos hasta 120°C',
        href: '/services/hot-oil',
      },
      {
        icon: HardHat,
        title: 'SCADA - Tiempo Real',
        description: 'Adquisición de datos con tecnología avanzada',
        href: '/services/scada',
      },
      {
        icon: Wrench,
        title: 'Transporte de Fluidos',
        description: 'Capacidades de 20-30 m³',
        href: '/services/fluid-transport',
      },
    ],
  },
]

export const SOLUTIONS_MENU: MegaMenuSection[] = [
  {
    category: 'Servicios Adicionales',
    items: [
      {
        icon: Wrench,
        title: 'Herramientas de Completación',
        description: 'Empacadores, camisas, mandriles y accesorios',
        href: '/solutions/completion-tools',
      },
      {
        icon: HardHat,
        title: 'Renta de Tubería',
        description: 'Tubería y accesorios de 2" a 6" hasta 15,000 psi',
        href: '/solutions/pipe-rental',
      },
      {
        icon: Leaf,
        title: 'Rehabilitación de Plantas',
        description: 'Tratamiento de agua y optimización de procesos',
        href: '/solutions/plant-rehabilitation',
      },
    ],
  },
  {
    category: 'Apoyo Operativo',
    items: [
      {
        icon: Building2,
        title: 'Servicios Auxiliares',
        description: 'Frac tanks, plantas eléctricas, iluminación y más',
        href: '/solutions/auxiliary-services',
      },
      {
        icon: Shield,
        title: 'HSE',
        description: 'Salud, Seguridad y Medio Ambiente',
        href: '/solutions/hse',
      },
      {
        icon: Award,
        title: 'Sistema Integrado de Gestión',
        description: 'ISO 9001, 45001 y 14001',
        href: '/solutions/management-system',
      },
    ],
  },
]

export const ABOUT_MENU: MegaMenuSection[] = [
  {
    category: 'La Empresa',
    items: [
      {
        icon: Target,
        title: 'Quiénes Somos',
        description: 'Líderes en servicios petroleros en México',
        href: '/about',
      },
      {
        icon: Target,
        title: 'Misión y Visión',
        description: 'Nuestro propósito y objetivos',
        href: '/about/mission-vision',
      },
      {
        icon: Award,
        title: 'Certificaciones',
        description: 'ISO 9001, 45001 y 14001',
        href: '/about/certifications',
      },
    ],
  },
  {
    category: 'Nuestro Compromiso',
    items: [
      {
        icon: Shield,
        title: 'HSE',
        description: 'Salud, Seguridad y Medio Ambiente',
        href: '/about/safety-health',
      },
      {
        icon: Users,
        title: 'Clientes',
        description: 'Campos PEMEX y activos petroleros',
        href: '/about/clients',
      },
      {
        icon: MapPin,
        title: 'Ubicaciones',
        description: 'Torre Ankor, Tabasco 2000',
        href: '/about/locations',
      },
    ],
  },
]

export interface NavLink {
  label: string
  href: string
  hasDropdown?: boolean
}

export const MAIN_NAV_LINKS: NavLink[] = [
  { label: 'Servicios', href: '/services', hasDropdown: true },
  { label: 'Soluciones', href: '/solutions', hasDropdown: true },
  { label: 'Nosotros', href: '/about', hasDropdown: true },
  { label: 'Certificaciones', href: '/about/certifications' },
  { label: 'Contacto', href: '/contact' },
]

export const FOOTER_LINKS = {
  services: [
    { label: 'Medición de Hidrocarburos', href: '/services/hydrocarbon-measurement' },
    { label: 'Tubería Flexible', href: '/services/coiled-tubing' },
    { label: 'Línea de Acero', href: '/services/wireline' },
    { label: 'Estimulación de Pozos', href: '/services/well-stimulation' },
  ],
  solutions: [
    { label: 'Herramientas de Completación', href: '/solutions/completion-tools' },
    { label: 'Servicios Auxiliares', href: '/solutions/auxiliary-services' },
    { label: 'HSE', href: '/solutions/hse' },
    { label: 'Sistema de Gestión', href: '/solutions/management-system' },
  ],
  company: [
    { label: 'Quiénes Somos', href: '/about' },
    { label: 'Misión y Visión', href: '/about/mission-vision' },
    { label: 'Certificaciones', href: '/about/certifications' },
    { label: 'Contacto', href: '/contact' },
  ],
  legal: [
    { label: 'Privacidad', href: '/privacy' },
    { label: 'Términos y Condiciones', href: '/terms' },
    { label: 'Cookies', href: '/cookies' },
    { label: 'Avisos Legales', href: '/legal-notices' },
  ],
} as const
