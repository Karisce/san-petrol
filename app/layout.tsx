import 'styles/tailwind.css'
import { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { CONTACT_INFO } from '@/constants'
import { generateOrganizationSchema } from '@/lib/metadata'
import Footer from 'components/common/Footer'
import Header from 'components/zapier/Header'
import TopBanner from 'components/zapier/TopBanner'

// Load Inter font
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(CONTACT_INFO.website),
  title: {
    default: 'SanPetrol - Servicios Petroleros de Excelencia en México',
    template: '%s | SanPetrol',
  },
  description:
    'Empresa líder en servicios petroleros en México. Medición de hidrocarburos, tubería flexible, inducción mecánica, bombeos y más. Equipo certificado ISO 9001, 45001 y 14001.',
  keywords: [
    'SanPetrol',
    'servicios petroleros',
    'medición de hidrocarburos',
    'tubería flexible',
    'coiled tubing',
    'inducción mecánica',
    'PEMEX',
    'wireline',
    'estimulación de pozos',
    'ISO 9001',
    'ISO 14001',
    'ISO 45001',
    'Tabasco',
    'México',
  ],
  authors: [{ name: CONTACT_INFO.company.name }],
  creator: CONTACT_INFO.company.name,
  publisher: CONTACT_INFO.company.name,
  openGraph: {
    type: 'website',
    locale: 'es_MX',
    url: CONTACT_INFO.website,
    siteName: CONTACT_INFO.company.name,
    title: 'SanPetrol - Servicios Petroleros de Excelencia en México',
    description:
      'Empresa líder en servicios petroleros. Tecnología de vanguardia y personal certificado para campos de PEMEX.',
    images: [
      {
        url: '/images/og-default.png',
        width: 1200,
        height: 630,
        alt: 'SanPetrol',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SanPetrol - Servicios Petroleros de Excelencia en México',
    description:
      'Empresa líder en servicios petroleros. Tecnología de vanguardia y personal certificado para campos de PEMEX.',
    images: ['/images/og-default.png'],
    creator: '@sanpetrol',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#009ba8',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationSchema = generateOrganizationSchema()

  return (
    <html lang="es" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </head>
      <body className={inter.className}>
        <TopBanner />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
