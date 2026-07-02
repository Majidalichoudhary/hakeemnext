import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import MedicalHighlights from '@/components/MedicalHighlights'
import ArticlesSection from '@/components/ArticlesSection'
import AppSection from '@/components/AppSection'
import AboutSection from '@/components/AboutSection'
import Footer from '@/components/Footer'
import { defaultArticles } from '@/data/articles'
import { BASE_URL, SITE_META } from '@/lib/seo'

export const metadata: Metadata = {
  title: `${SITE_META.name} – ${SITE_META.tagline}`,
  description: SITE_META.description,
  alternates: { canonical: BASE_URL },
}

/* ── JSON-LD: Organisation + WebSite (sitelinks search) ── */
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'HakeemX',
  url: BASE_URL,
  logo: {
    '@type': 'ImageObject',
    url: `${BASE_URL}/logo.png`,
    width: 512,
    height: 512,
  },
  description: SITE_META.description,
  foundingDate: '2024',
  areaServed: 'PK',
  knowsAbout: ['Health Awareness', 'Symptom Checking', 'Medical Education', 'AI Health Guidance'],
  sameAs: [],
}

const webSiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'HakeemX',
  url: BASE_URL,
  description: SITE_META.description,
  inLanguage: 'en',
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${BASE_URL}/#articles?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
}

const medicalBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'MedicalBusiness',
  name: 'HakeemX',
  url: BASE_URL,
  description: 'AI-powered health awareness platform providing trusted medical education articles and symptom guidance.',
  medicalSpecialty: [
    'Neurology', 'Cardiology', 'Oncology', 'Endocrinology', 'Infectious Disease', 'Psychiatry',
  ],
}

export default function HomePage() {
  return (
    <>
      {/* Structured data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalBusinessSchema) }} />

      <Navbar />
      <main>
        <Hero articleCount={defaultArticles.length} />
        <MedicalHighlights />
        <ArticlesSection />
        <AppSection />
        <AboutSection />
      </main>
      <Footer />
    </>
  )
}
