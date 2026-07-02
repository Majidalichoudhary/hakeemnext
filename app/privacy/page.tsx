import type { Metadata } from 'next'
import { BASE_URL } from '@/lib/seo'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Read the HakeemX Privacy Policy. Learn how we collect, use, and protect your personal data when you visit hakeemx.com or use our health awareness services.',
  keywords: ['HakeemX privacy policy', 'data protection', 'health app privacy'],
  alternates: { canonical: `${BASE_URL}/privacy` },
  robots: { index: true, follow: false },
  openGraph: {
    title: 'Privacy Policy | HakeemX',
    description: 'Learn how HakeemX collects, uses, and protects your personal data.',
    url: `${BASE_URL}/privacy`,
    type: 'website',
  },
}

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 pb-20 px-6 min-h-screen bg-[#f8fafb]" id="main-content">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-[#0C0C0C] mb-2" style={{ fontFamily: '"Playfair Display", serif', fontSize: '2rem' }}>
            Privacy Policy
          </h1>
          <p className="text-sm text-gray-400 mb-6">Last updated: January 2025</p>
          <div className="w-10 h-0.5 bg-[#1168ED] rounded-full mb-8" />

          <div className="prose bg-white rounded-2xl p-8 border border-gray-100 shadow-sm space-y-0">
            <p>HakeemX (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) is committed to protecting your privacy. This policy explains how we collect, use, and safeguard information when you visit hakeemx.com.</p>
            <h2>1. Information We Collect</h2>
            <p>We may collect the following types of information:</p>
            <ul>
              <li><strong>Contact information</strong> — name and email when you fill out our contact form</li>
              <li><strong>Usage data</strong> — pages visited, time on site, browser type, and device information via analytics tools</li>
              <li><strong>Cookies</strong> — small files stored on your device to improve your browsing experience</li>
            </ul>
            <h2>2. How We Use Your Information</h2>
            <ul>
              <li>Respond to your messages and inquiries</li>
              <li>Understand how our website is used and improve content</li>
              <li>Send updates if you have opted in</li>
              <li>Comply with legal obligations</li>
            </ul>
            <h2>3. Medical Disclaimer</h2>
            <p>All content on HakeemX is for general health awareness and educational purposes only. It is not intended to replace professional medical advice, diagnosis, or treatment.</p>
            <h2>4. Third-Party Services</h2>
            <p>We may use third-party analytics services (such as Google Analytics) to understand site traffic. These services may collect anonymised data subject to their own privacy policies.</p>
            <h2>5. Data Security</h2>
            <p>We implement appropriate technical measures to protect your data. However, no internet transmission is 100% secure, and we cannot guarantee absolute security.</p>
            <h2>6. Your Rights</h2>
            <p>You have the right to access, correct, or request deletion of any personal data we hold about you. To exercise these rights, contact us at info@hakeemx.com.</p>
            <h2>7. Changes to This Policy</h2>
            <p>We may update this policy periodically. Continued use of the site after changes constitutes acceptance of the revised policy.</p>
            <h2>8. Contact</h2>
            <p>For privacy-related inquiries, email us at <strong>info@hakeemx.com</strong>.</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
