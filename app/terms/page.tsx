import type { Metadata } from 'next'
import { BASE_URL } from '@/lib/seo'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description:
    'Read the HakeemX Terms & Conditions. Understand the rules for using our health awareness platform, medical disclaimer, intellectual property rights, and governing law.',
  keywords: ['HakeemX terms', 'health app terms of service', 'medical disclaimer'],
  alternates: { canonical: `${BASE_URL}/terms` },
  robots: { index: true, follow: false },
  openGraph: {
    title: 'Terms & Conditions | HakeemX',
    description: 'Understand the rules and medical disclaimer for using HakeemX.',
    url: `${BASE_URL}/terms`,
    type: 'website',
  },
}

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 pb-20 px-6 min-h-screen bg-[#f8fafb]" id="main-content">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-[#0C0C0C] mb-2" style={{ fontFamily: '"Playfair Display", serif', fontSize: '2rem' }}>
            Terms &amp; Conditions
          </h1>
          <p className="text-sm text-gray-400 mb-6">Last updated: January 2025</p>
          <div className="w-10 h-0.5 bg-[#1168ED] rounded-full mb-8" />

          <div className="prose bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
            <p>By accessing and using hakeemx.com, you agree to be bound by the following terms. Please read them carefully.</p>
            <h2>1. Use of Content</h2>
            <p>All articles, text, and media on HakeemX are for personal, non-commercial use. You may not reproduce, distribute, or republish our content without written permission.</p>
            <h2>2. Medical Disclaimer</h2>
            <p>HakeemX provides health awareness information for educational purposes only. Nothing on this website constitutes medical advice, diagnosis, or treatment. In an emergency, call your local emergency services immediately.</p>
            <h2>3. Accuracy of Information</h2>
            <p>We strive to keep all content accurate and up to date. However, medical knowledge evolves. HakeemX makes no warranties regarding the completeness or accuracy of any article.</p>
            <h2>4. Intellectual Property</h2>
            <p>All content on HakeemX, including text, graphics, and the HakeemX name and logo, is the intellectual property of HakeemX and is protected under applicable law.</p>
            <h2>5. External Links</h2>
            <p>Our site may contain links to third-party websites. We are not responsible for the content, privacy practices, or accuracy of external sites.</p>
            <h2>6. Limitation of Liability</h2>
            <p>HakeemX shall not be liable for any damages arising from the use or inability to use this website or its content, including reliance on health information provided.</p>
            <h2>7. Governing Law</h2>
            <p>These terms are governed by the laws of Pakistan. Any disputes shall be resolved under Pakistani jurisdiction.</p>
            <h2>8. Changes to Terms</h2>
            <p>We reserve the right to modify these terms at any time. Continued use of the website constitutes acceptance of any updated terms.</p>
            <h2>9. Contact</h2>
            <p>For questions about these terms, reach us at <strong>info@hakeemx.com</strong>.</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
