import '@fontsource-variable/playfair-display/wght.css'
import '@fontsource-variable/outfit/wght.css'
import '@fontsource/jetbrains-mono/400.css'
import './globals.css'
import Cursor from '@/components/Cursor'

const SITE_URL = 'https://www.pateldev.ca'
const TITLE = 'Dev Patel — Full Stack Developer in Toronto'
const DESCRIPTION =
  'Full Stack Developer in Toronto with 2.5 years of professional experience building production web apps across MERN, Spring Boot and AI. Humber Polytechnic graduate, open to full-stack and backend roles.'

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'Dev Patel',
    title: TITLE,
    description: DESCRIPTION,
    locale: 'en_CA',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/icon.svg' }],
    shortcut: [{ url: '/icon.svg' }],
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0A0908',
  colorScheme: 'dark',
}

// Structured data so Google understands who this site is about.
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Dev Patel',
  url: SITE_URL,
  jobTitle: 'Full Stack Developer',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Toronto',
    addressRegion: 'ON',
    addressCountry: 'CA',
  },
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Humber Polytechnic' },
    { '@type': 'CollegeOrUniversity', name: 'Silver Oak University' },
  ],
  knowsAbout: ['React', 'Node.js', 'MongoDB', 'Spring Boot', 'PostgreSQL', 'PyTorch', 'TypeScript'],
  sameAs: [
    'https://github.com/dev1654',
    'https://www.linkedin.com/in/devpatel878',
  ],
}

export default function RootLayout({ children }) {
  return (
    <html lang="en-CA" data-theme="dark">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Cursor />
        {children}
      </body>
    </html>
  )
}
