/**
 * Contact Information
 * Single source of truth for all contact details across the site
 */

export const CONTACT_INFO = {
  company: {
    name: 'SanPetrol XXI',
    legalName: 'SanPetrol XXI S.A. de C.V.',
    tagline: 'Servicios Petroleros de Excelencia',
  },
  phone: {
    primary: '+52 993 353 4476',
    secondary: '+52 993 353 4476',
    formatted: {
      primary: '+52 993 353 4476',
      secondary: '+52 993 353 4476',
    },
  },
  email: {
    general: 'contacto@sanpetrol.mx',
    sales: 'contacto@sanpetrol.mx',
    support: 'contacto@sanpetrol.mx',
    training: 'contacto@sanpetrol.mx',
    tenders: 'licitaciones@sanpetrol.mx',
  },
  address: {
    street: 'Torre Ankor - Tabasco 2000',
    colony: 'Cd. Industrial',
    city: 'Villahermosa',
    state: 'Tabasco',
    zipCode: '86035',
    country: 'México',
    full: 'Torre Ankor - Tabasco 2000, Cd. Industrial, Villahermosa, Tabasco, México',
  },
  social: {
    linkedin: 'https://www.linkedin.com/company/sanpetrol-xxi/',
    facebook: '',
    twitter: '',
    instagram: '',
  },
  hours: {
    weekday: 'Lunes a Viernes: 8:00 AM - 6:00 PM',
    saturday: 'Sábado: 9:00 AM - 2:00 PM',
    sunday: 'Domingo: Cerrado',
  },
  website: 'https://sanpetrolxxi.com',
} as const

export const EMERGENCY_CONTACT = {
  phone: '+52 993 353 4476',
  available: '24/7',
} as const
