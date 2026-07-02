import type { Metadata } from 'next'
import { BASE_URL, SITE_META } from '@/lib/seo'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),

  /* ── Title template: article pages become "Article Title | HakeemX" ── */
  title: {
    default: `${SITE_META.name} – ${SITE_META.tagline}`,
    template: `%s | ${SITE_META.name}`,
  },

  description: SITE_META.description,
  keywords: SITE_META.keywords,

  authors: [{ name: 'HakeemX Editorial Team', url: BASE_URL }],
  creator: 'HakeemX',
  publisher: 'HakeemX',
  category: 'health',

  /* ── Canonical + language ── */
  alternates: { canonical: BASE_URL },

  /* ── Crawler directives ── */
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  /* ── Open Graph ── */
  openGraph: {
    title: `${SITE_META.name} – ${SITE_META.tagline}`,
    description: SITE_META.description,
    url: BASE_URL,
    siteName: SITE_META.name,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/logo.png',
        width: 1200,
        height: 630,
        alt: 'HakeemX – AI Symptom Checker & Health Awareness',
      },
    ],
  },

  /* ── Twitter / X ── */
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_META.name} – ${SITE_META.tagline}`,
    description: SITE_META.description,
    images: ['/logo.png'],
  },

  /* ── Verification placeholders ── */
  verification: {
    google: '', /* ← paste Google Search Console token here */
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#f8fafb]">{children}</body>
    </html>
  )
}
