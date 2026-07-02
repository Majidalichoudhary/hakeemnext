import type { Metadata } from 'next'
import { BASE_URL } from '@/lib/seo'
import ContactForm from './ContactForm'

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with the HakeemX team. Send us your health topic suggestions, feedback, partnership inquiries, or general questions. We respond within 24–48 hours.',
  keywords: ['contact HakeemX', 'health article suggestions', 'HakeemX feedback', 'medical content request'],
  alternates: { canonical: `${BASE_URL}/contact` },
  openGraph: {
    title: 'Contact Us | HakeemX',
    description: 'Send us your health topic suggestions, feedback, or general questions.',
    url: `${BASE_URL}/contact`,
    type: 'website',
  },
}

export default function ContactPage() {
  return <ContactForm />
}
