import { Fraunces, DM_Sans } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header/Header'
import Footer from '@/components/Footer/Footer'
import Script from 'next/script'
import StructuredData from '@/components/StructuredData/StructuredData'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  weight: ['400', '600', '700'],
  style: ['normal', 'italic'],
  // Not preloaded: frees bandwidth for the LCP image/text on slow connections.
  // Headings briefly use the size-adjusted fallback (next/font) before swapping.
  preload: false,
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
  weight: ['400', '600'],
  preload: true,
})

export const metadata = {
  metadataBase: new URL('https://www.canymo.com'),
  title: { default: 'Canymo', template: '%s | Canymo' },
  description:
    "L'app de santé et bien-être pour chiens. Plans personnalisés, nutrition adaptée, suivi intelligent.",
  robots: { index: true, follow: true },
  // No canonical here: each page declares its own (otherwise the 404 would inherit the homepage's).
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    siteName: 'Canymo',
    images: [
      {
        url: '/images/og-default.jpg',
        width: 1200,
        height: 630,
        alt: "Canymo, l'app qui aide ton chien à retrouver son poids idéal",
      },
    ],
  },
  twitter: { card: 'summary_large_image' },
  verification: {
    google: 'eDZhYjmJSCKCuBtALP-71mheUVy4csfPJfMm0yvbJNg',
  },
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Canymo',
  url: 'https://www.canymo.com',
  logo: 'https://www.canymo.com/logo.png',
  description: "L'app de santé et bien-être pour chiens. Plans personnalisés, nutrition adaptée, suivi intelligent.",
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    url: 'https://www.canymo.com/contact',
  },
}

// Plausible analytics (privacy-friendly, no cookie banner needed).
// The outbound-links script automatically tracks clicks to app.canymo.com
// as "Outbound Link: Click" events (use them as conversions in Plausible).
// TODO(Zied): create the Plausible site, then set NEXT_PUBLIC_PLAUSIBLE_DOMAIN
// (e.g. "canymo.com") in Vercel. Nothing is loaded until it is set.
const PLAUSIBLE_DOMAIN = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body>
        <StructuredData data={organizationSchema} />
        <Header />
        <main>{children}</main>
        <Footer />
        {PLAUSIBLE_DOMAIN && (
          <Script
            defer
            data-domain={PLAUSIBLE_DOMAIN}
            src="https://plausible.io/js/script.outbound-links.js"
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  )
}
