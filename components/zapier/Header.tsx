'use client'

import {
  Activity,
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  ChevronDown,
  Cog,
  Droplet,
  Flame,
  Gauge,
  Leaf,
  MapPin,
  Menu,
  Monitor,
  Package,
  Shield,
  Sparkles,
  Target,
  TrendingUp,
  Truck,
  Wrench,
  X,
  Zap,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

/**
 * Header Component
 *
 * Main navigation header for the application.
 * Features:
 * - Responsive design with mobile menu
 * - Mega menu dropdowns with rich content
 * - Desktop and mobile navigation
 * - Authentication buttons (Log in, Sign up)
 * - Accessible navigation
 * - Active route highlighting
 * - Smooth animations with framer-motion style
 * - Click outside and ESC key to close mobile menu
 */

interface NavLink {
  label: string
  href: string
  hasDropdown?: boolean
  icon?: LucideIcon
}

interface MegaMenuItem {
  title: string
  description: string
  href: string
  icon: LucideIcon
}

interface MegaMenuSection {
  title: string
  items: MegaMenuItem[]
}

const mainNavLinks: NavLink[] = [
  { label: 'Servicios', href: '/services', hasDropdown: true },
  { label: 'Nosotros', href: '/about', hasDropdown: true },
  { label: 'Carreras', href: '/careers', hasDropdown: false },
  { label: 'Blog', href: '/blog', hasDropdown: false },
  { label: 'Contacto', href: '/contact', hasDropdown: false },
]

const secondaryNavLinks: NavLink[] = []

// Mega Menu Content Definitions
const megaMenuContent: Record<string, MegaMenuSection[]> = {
  Servicios: [
    {
      title: 'Servicios Principales',
      items: [
        {
          title: 'Medición de Hidrocarburos',
          description: 'Medición fiscal y operacional certificada',
          href: '/services/hydrocarbon-measurement',
          icon: Gauge,
        },
        {
          title: 'Tubería Flexible',
          description: 'Coiled Tubing hasta 8,200m profundidad',
          href: '/services/coiled-tubing',
          icon: Activity,
        },
        {
          title: 'Línea de Acero',
          description: 'Wireline para registros y cañoneo',
          href: '/services/wireline',
          icon: Zap,
        },
        {
          title: 'Bombeos Alta Presión',
          description: 'Hasta 15,000 PSI para estimulación',
          href: '/services/high-pressure-pumping',
          icon: Droplet,
        },
      ],
    },
    {
      title: 'Servicios Especializados',
      items: [
        {
          title: 'Estimulación de Pozos',
          description: 'Tratamientos ácidos y químicos',
          href: '/services/well-stimulation',
          icon: Sparkles,
        },
        {
          title: 'SCADA - Tiempo Real',
          description: 'Monitoreo y control automatizado',
          href: '/services/scada',
          icon: Monitor,
        },
        {
          title: 'Herramientas Completación',
          description: 'Empacadores y accesorios especializados',
          href: '/services/completion-tools',
          icon: Wrench,
        },
        {
          title: 'Ver Todos los Servicios',
          description: '16 servicios especializados disponibles',
          href: '/services',
          icon: TrendingUp,
        },
      ],
    },
  ],
  Nosotros: [
    {
      title: 'Nuestra Empresa',
      items: [
        {
          title: 'Quiénes Somos',
          description: 'Líder en servicios petroleros México',
          href: '/about',
          icon: Building2,
        },
        {
          title: 'Misión y Visión',
          description: 'Compromiso con la excelencia',
          href: '/about/mission-vision',
          icon: Target,
        },
        {
          title: 'Historia',
          description: 'Nuestra trayectoria',
          href: '/about/history',
          icon: BookOpen,
        },
      ],
    },
    {
      title: 'Calidad y Seguridad',
      items: [
        {
          title: 'Certificaciones',
          description: 'ISO 9001, 14001, 45001',
          href: '/certifications',
          icon: Award,
        },
        {
          title: 'Seguridad',
          description: 'HSE en cada operación',
          href: '/about/safety-health',
          icon: Shield,
        },
        {
          title: 'Ubicación',
          description: 'Villahermosa, Tabasco',
          href: '/about/locations',
          icon: MapPin,
        },
      ],
    },
  ],
}

export default function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null)
  const [dropdownPosition, setDropdownPosition] = useState<'left' | 'right'>('left')
  const mobileMenuRef = useRef<HTMLDivElement>(null)
  const _dropdownRefs = useRef<Record<string, HTMLDivElement | null>>({})

  const handleDropdownClick = (label: string, hasDropdown?: boolean) => {
    if (hasDropdown) {
      setActiveDropdown(activeDropdown === label ? null : label)
    }
  }

  const calculateDropdownPosition = (buttonElement: HTMLElement) => {
    const buttonRect = buttonElement.getBoundingClientRect()
    const dropdownWidth = 720
    const viewportWidth = window.innerWidth
    const spaceOnRight = viewportWidth - buttonRect.left
    const spaceOnLeft = buttonRect.right

    // Si hay suficiente espacio a la derecha, alinear a la izquierda
    // Si no, alinear a la derecha
    if (spaceOnRight >= dropdownWidth) {
      setDropdownPosition('left')
    } else if (spaceOnLeft >= dropdownWidth) {
      setDropdownPosition('right')
    } else {
      // Si no cabe en ningún lado, centrar
      setDropdownPosition('left')
    }
  }

  const handleDropdownOpen = (label: string, event: React.MouseEvent<HTMLButtonElement>) => {
    setActiveDropdown(label)
    calculateDropdownPosition(event.currentTarget)
  }

  // Close mobile menu on ESC key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false)
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [mobileMenuOpen])

  // Close mobile menu on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        mobileMenuOpen &&
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(e.target as Node)
      ) {
        setMobileMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [mobileMenuOpen])

  // Helper function to check if route is active
  const isActiveRoute = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <header
      className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white backdrop-blur-sm"
      data-testid="header"
    >
      <div className="mx-auto flex w-full items-center justify-between gap-4 px-4 py-3 md:gap-8 md:px-8 lg:px-12">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="SanPetrol">
          <img src="/images/sp-logo.png" alt="SanPetrol" className="h-9 w-auto md:h-10" />
        </Link>

        {/* Desktop Main Navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {mainNavLinks.map((link) => {
            const isActive = activeDropdown === link.label
            const isCurrentRoute = isActiveRoute(link.href)

            if (link.hasDropdown) {
              return (
                <div key={link.label} className="relative">
                  <button
                    onMouseEnter={(e) => handleDropdownOpen(link.label, e)}
                    onClick={(e) => {
                      handleDropdownClick(link.label, link.hasDropdown)
                      calculateDropdownPosition(e.currentTarget)
                    }}
                    className={`group relative px-4 py-2 text-base font-semibold transition-all ${
                      isCurrentRoute || isActive
                        ? 'text-header-accent'
                        : 'text-zinc-800 hover:text-zinc-900'
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      {link.label}
                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-200 ${isActive ? 'rotate-180' : ''}`}
                      />
                    </span>

                    {/* Animated accent bar */}
                    {(isActive || isCurrentRoute) && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-header-accent" />
                    )}
                  </button>

                  {/* Mega Menu Dropdown */}
                  {isActive && megaMenuContent[link.label] && (
                    <div
                      className={`absolute ${dropdownPosition === 'left' ? 'left-0' : 'right-0'} top-full z-50 mt-1 w-[680px] animate-[fadeIn_0.15s_ease-out]`}
                      style={{
                        maxWidth: 'calc(100vw - 2rem)',
                      }}
                      onMouseLeave={() => setActiveDropdown(null)}
                    >
                      <div className="rounded-md border border-gray-200 bg-white shadow-xl">
                        <div className="grid grid-cols-2 gap-8 p-6">
                          {(megaMenuContent[link.label] ?? []).map((section, sectionIdx) => (
                            <div key={sectionIdx}>
                              <h3 className="mb-4 px-3 text-[11px] font-bold uppercase tracking-widest text-gray-500">
                                {section.title}
                              </h3>
                              <div className="space-y-1">
                                {section.items.map((item, itemIdx) => {
                                  const Icon = item.icon
                                  const isViewAll = item.title === 'Ver Todos los Servicios'
                                  return (
                                    <Link
                                      key={itemIdx}
                                      href={item.href}
                                      onClick={() => setActiveDropdown(null)}
                                      className={`group flex items-start gap-3 rounded-md px-3 py-2.5 transition-all duration-150 ${
                                        isViewAll
                                          ? 'border-2 border-header-accent/20 bg-header-accent/5 hover:border-header-accent hover:bg-header-accent/10'
                                          : 'hover:bg-gray-50'
                                      }`}
                                    >
                                      <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md transition-all duration-150 ${
                                        isViewAll
                                          ? 'bg-header-accent text-white'
                                          : 'bg-gray-100 text-gray-600 group-hover:bg-header-accent group-hover:text-white'
                                      }`}>
                                        <Icon size={16} />
                                      </div>
                                      <div className="flex-1 min-w-0">
                                        <div className="mb-0.5 flex items-center gap-2">
                                          <span className={`text-[15px] font-semibold transition-colors ${
                                            isViewAll
                                              ? 'text-header-accent'
                                              : 'text-gray-900 group-hover:text-header-accent'
                                          }`}>
                                            {item.title}
                                          </span>
                                          <ArrowRight
                                            size={14}
                                            className={`shrink-0 transition-all duration-150 ${
                                              isViewAll
                                                ? 'translate-x-0 text-header-accent opacity-100 group-hover:translate-x-1'
                                                : 'translate-x-0 text-gray-400 opacity-0 group-hover:translate-x-1 group-hover:opacity-100'
                                            }`}
                                          />
                                        </div>
                                        <p className="text-[13px] leading-relaxed text-gray-600">
                                          {item.description}
                                        </p>
                                      </div>
                                    </Link>
                                  )
                                })}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 text-base font-semibold transition-all ${
                  isCurrentRoute
                    ? 'text-header-accent'
                    : 'text-zinc-800 hover:text-zinc-900'
                }`}
              >
                {link.label}
                {isCurrentRoute && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-header-accent" />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Spacer */}
        <div className="hidden flex-1 lg:block" />

        {/* Desktop CTA Buttons */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/services"
            className="border-2 border-zinc-300 bg-white px-6 py-2.5 text-sm font-bold uppercase tracking-wider text-zinc-800 transition-all hover:border-zinc-900 hover:bg-zinc-50"
          >
            Ver Servicios
          </Link>
          <Link
            href="/contact"
            className="border-2 border-header-accent bg-header-accent px-6 py-2.5 text-sm font-bold uppercase tracking-wider text-white transition-all hover:border-header-accent-dark hover:bg-header-accent-dark"
          >
            Cotizar
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          {/* Mobile CTA Button */}
          <Link
            href="/contact"
            className="min-h-[44px] border-2 border-header-accent bg-header-accent px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-all hover:border-header-accent-dark hover:bg-header-accent-dark sm:text-sm"
          >
            Cotizar
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center p-2.5 text-zinc-800 transition-colors hover:bg-zinc-100 active:bg-zinc-200"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div ref={mobileMenuRef} className="max-h-[calc(100vh-60px)] overflow-y-auto border-t border-zinc-200 bg-white lg:hidden">
          <nav className="px-4 py-4 sm:px-6 sm:py-6" aria-label="Mobile navigation">
            {/* Main Nav Links with Mega Menus */}
            <ul className="space-y-1">
              {mainNavLinks.map((link) => {
                const isCurrentRoute = isActiveRoute(link.href)
                const menuContent = megaMenuContent[link.label]
                const isExpanded = mobileDropdown === link.label

                return (
                  <li key={link.href}>
                    {link.hasDropdown && menuContent ? (
                      <div>
                        <button
                          onClick={() => setMobileDropdown(isExpanded ? null : link.label)}
                          className={`flex min-h-[44px] w-full items-center justify-between px-3 py-3 text-left text-sm font-semibold uppercase tracking-wider transition-colors hover:bg-header-highlight active:bg-header-highlight sm:text-base ${
                            isCurrentRoute ? 'bg-header-highlight text-header-accent' : 'text-header-text'
                          }`}
                        >
                          {link.label}
                          <ChevronDown
                            size={20}
                            className={`shrink-0 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                          />
                        </button>

                        {/* Accordion Content */}
                        {isExpanded && (
                          <div className="mt-2 space-y-3 border-l-2 border-header-accent bg-gray-50 p-3 sm:space-y-4 sm:p-4">
                            {menuContent.map((section, sectionIdx) => (
                              <div key={sectionIdx}>
                                <div className="mb-2 px-1 text-[10px] font-semibold uppercase tracking-wider text-header-text-secondary sm:text-xs">
                                  {section.title}
                                </div>
                                <ul className="space-y-0.5">
                                  {section.items.map((item, itemIdx) => {
                                    const Icon = item.icon
                                    return (
                                      <li key={itemIdx}>
                                        <Link
                                          href={item.href}
                                          className="flex min-h-[48px] items-start gap-2.5 border-l-2 border-transparent p-2.5 transition-colors hover:border-header-accent hover:bg-white active:bg-white sm:gap-3 sm:p-3"
                                          onClick={() => {
                                            setMobileMenuOpen(false)
                                            setMobileDropdown(null)
                                          }}
                                        >
                                          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-header-accent/20 bg-header-accent/5 sm:h-8 sm:w-8">
                                            <Icon size={18} className="text-header-accent sm:h-4 sm:w-4" />
                                          </div>
                                          <div className="min-w-0 flex-1">
                                            <div className="text-[13px] font-bold leading-tight text-header-text sm:text-sm">
                                              {item.title}
                                            </div>
                                            <div className="mt-0.5 text-[11px] leading-snug text-header-text-secondary sm:text-xs">
                                              {item.description}
                                            </div>
                                          </div>
                                        </Link>
                                      </li>
                                    )
                                  })}
                                </ul>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <Link
                        href={link.href}
                        className={`block min-h-[44px] px-3 py-3 text-sm font-semibold uppercase tracking-wider transition-colors hover:bg-header-highlight active:bg-header-highlight sm:text-base ${
                          isCurrentRoute ? 'bg-header-highlight text-header-accent' : 'text-header-text'
                        }`}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                )
              })}
            </ul>

            {/* Secondary Nav Links */}
            {secondaryNavLinks.length > 0 && (
              <ul className="mt-4 space-y-1 border-t border-gray-200 pt-4">
                {secondaryNavLinks.map((link) => {
                  const isCurrentRoute = isActiveRoute(link.href)
                  const Icon = link.icon
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={`flex min-h-[44px] items-center gap-2 px-3 py-3 text-sm font-semibold uppercase tracking-wider transition-colors hover:bg-header-highlight active:bg-header-highlight sm:text-base ${
                          isCurrentRoute ? 'bg-header-highlight text-header-accent' : 'text-header-text'
                        }`}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {Icon && <Icon size={18} />}
                        {link.label}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            )}

            {/* Mobile CTA Buttons */}
            <div className="mt-4 space-y-2.5 border-t border-zinc-200 pt-4">
              <Link
                href="/contact"
                className="block min-h-[48px] border-2 border-header-accent bg-header-accent px-4 py-3.5 text-center text-sm font-bold uppercase tracking-wider text-white transition-all hover:border-header-accent-dark hover:bg-header-accent-dark active:bg-header-accent-dark"
                onClick={() => setMobileMenuOpen(false)}
              >
                Cotizar Ahora
              </Link>
              <Link
                href="/services"
                className="block min-h-[48px] border-2 border-zinc-300 bg-white px-4 py-3.5 text-center text-sm font-bold uppercase tracking-wider text-zinc-800 transition-all hover:border-zinc-900 hover:bg-zinc-50 active:bg-zinc-100"
                onClick={() => setMobileMenuOpen(false)}
              >
                Ver Servicios
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
