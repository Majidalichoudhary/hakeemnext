import type { Metadata } from 'next'
import { BASE_URL } from '@/lib/seo'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Read the HakeemX Privacy Policy. Learn how we collect, use, and protect your personal and health data when you visit hakeemx.com or use the HakeemX app.',
  keywords: ['HakeemX privacy policy', 'data protection', 'health app privacy'],
  alternates: { canonical: `${BASE_URL}/privacy` },
  robots: { index: true, follow: false },
  openGraph: {
    title: 'Privacy Policy | HakeemX',
    description: 'Learn how HakeemX collects, uses, and protects your personal and health data.',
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
          <p className="text-sm text-gray-400 mb-6">Last updated: July 2026</p>
          <div className="w-10 h-0.5 bg-[#1168ED] rounded-full mb-8" />

          <div className="prose bg-white rounded-2xl p-8 border border-gray-100 shadow-sm space-y-0">
            <p>
              HakeemX (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) is committed to protecting your
              privacy. This policy explains how we collect, use, store, and protect information when you visit
              hakeemx.com or use the HakeemX mobile app (together, the &ldquo;Service&rdquo;). Because HakeemX helps
              you understand your symptoms, some of the information involved is health information, and we&rsquo;ve
              tried to be specific and plain about how it&rsquo;s handled rather than relying on generic language.
            </p>

            <h2>1. Information We Collect</h2>

            <h3>Account information</h3>
            <p>
              To use the app, you create an account with an email and password, or sign in with Google. We store
              your email address and a unique account identifier. If you contact us through the website, we also
              collect the name and email you provide.
            </p>

            <h3>Health profile information</h3>
            <p>
              When you set up a profile in the app (for yourself or a family member you&rsquo;re managing), we
              collect age, gender, height, weight, and any chronic conditions you choose to list. You can create
              more than one profile under a single account &mdash; for example, to track symptoms for a child or
              another family member.
            </p>

            <h3>Symptom check-in data</h3>
            <p>
              When you run a symptom check, we collect the symptom you selected and your answers to the
              follow-up questions, along with the AI-generated analysis produced for that check (possible causes,
              suggested home remedies, and prevention tips). This is saved to your account&rsquo;s history so you
              can review past check-ins and see how a symptom has changed over time.
            </p>

            <h3>Location data</h3>
            <p>
              If you use the &ldquo;find nearby hospital&rdquo; or &ldquo;find a specialist&rdquo; feature, the app
              requests your device&rsquo;s location at that moment to open a maps search near you. We do not store
              this location &mdash; it&rsquo;s used only to build that one search and is not saved to our servers or
              linked to your account.
            </p>

            <h3>Usage and device data (website)</h3>
            <p>
              When you visit hakeemx.com, we may collect pages visited, time on site, browser type, and device
              information via analytics tools, in order to understand how the website is used.
            </p>

            <h3>Cookies</h3>
            <p>
              The website uses small files (&ldquo;cookies&rdquo;) stored on your device to support basic site
              functionality and analytics. The mobile app does not use browser cookies.
            </p>

            <h2>2. How We Use Your Information</h2>
            <ul>
              <li>Generate an AI-based analysis of possible causes, home remedies, and prevention tips for the symptoms you report</li>
              <li>Save your check-in history so you can review past results and compare how a symptom has changed between visits</li>
              <li>Let you manage profiles for multiple family members under one account</li>
              <li>Send you reminders or comparison notifications, if you&rsquo;ve enabled them</li>
              <li>Respond to messages, feedback, and support requests</li>
              <li>Understand how the website and app are used and improve them over time</li>
              <li>Maintain the security of accounts and investigate reported problems, such as a flagged question</li>
              <li>Comply with legal obligations</li>
            </ul>

            <h2>3. AI-Powered Symptom Analysis</h2>
            <p>
              To generate your results, your symptom answers and the relevant profile details (age, gender,
              height, weight, and any listed conditions) are sent to a third-party AI provider &mdash; primarily
              Google&rsquo;s Gemini API, with OpenAI&rsquo;s API used as a backup if Gemini is unavailable. We do
              not send your name, email, or any other identifying information to these AI providers as part of
              that request &mdash; only the clinical details needed to produce an analysis.
            </p>
            <p>
              To reduce cost and response time, we cache AI-generated results for reuse when a different user
              enters a closely matching combination of symptom, answers, and a coarse profile signature (a broad
              age range, gender, and whether any condition is listed &mdash; not your specific age or condition).
              These cached entries are not linked to your account or identity and cannot be traced back to you.
            </p>
            <p>
              AI-generated results are provided for general informational purposes only and are not a medical
              diagnosis. See Section 12 for our full medical disclaimer.
            </p>

            <h2>4. Data Sharing &amp; Third-Party Services</h2>
            <p>We work with a small number of service providers to run HakeemX. We don&rsquo;t sell your data.</p>
            <ul>
              <li><strong>Firebase (Google)</strong> &mdash; authentication, database storage, and account management for the app</li>
              <li><strong>Google Sign-In</strong> &mdash; if you choose to sign in with Google, we receive your email and account identifier from Google to create or match your HakeemX account</li>
              <li><strong>Google Gemini API</strong> &mdash; processes your symptom answers and profile details to generate your results, as described in Section 3</li>
              <li><strong>OpenAI API</strong> &mdash; used only as a fallback if Gemini is unavailable, under the same conditions described in Section 3</li>
              <li><strong>Website analytics providers</strong> (e.g. Google Analytics) &mdash; may collect anonymised data about how hakeemx.com is used, subject to their own privacy policies</li>
            </ul>
            <p>
              These providers may process data on servers located outside your country, including in the United
              States. Where required, we rely on the safeguards those providers offer for international data
              transfers.
            </p>

            <h2>5. Data Storage &amp; Security</h2>
            <p>
              Your account and health profile data is stored in Firebase (Firestore), protected by access rules
              that restrict your data to your own account. Data is encrypted in transit. However, no method of
              transmission or storage is 100% secure, and we cannot guarantee absolute security.
            </p>

            <h2>6. Data Retention</h2>
            <p>
              We keep your account data for as long as your account is active. If you delete your account (see
              Section 8), we permanently remove your profiles, symptom history, notifications, and any question
              reports you&rsquo;ve filed. Cached AI results (Section 3) are not personal data and are not linked
              to your account, so they are not affected by account deletion. Website feedback submissions are
              not linked back to a readable, identifiable record and are retained separately from your account.
            </p>

            <h2>7. Your Rights &amp; Choices</h2>
            <p>
              You have the right to access, correct, or request deletion of personal data we hold about you. You
              can update most profile details directly in the app. For anything else, contact us at
              info@hakeemx.com.
            </p>

            <h2>8. Deleting Your Account</h2>
            <p>
              You can permanently delete your account at any time from Settings → Delete Account in the app. This
              removes your profiles, symptom history, notifications, and question reports, and deletes your
              account itself. This action cannot be undone.
            </p>

            <h2>9. Children&rsquo;s Privacy</h2>
            <p>
              HakeemX accounts are intended for use by adults. A parent or guardian may create a profile within
              their own account to track symptoms for a child in their care, but we do not knowingly allow
              children to create their own HakeemX account or interact with the Service unsupervised. If you
              believe a child has created an account directly, contact us at info@hakeemx.com and we will take
              appropriate action.
            </p>

            <h2>10. Medical Disclaimer</h2>
            <p>
              All content on HakeemX &mdash; including AI-generated symptom analysis &mdash; is for general
              health awareness and educational purposes only. It is not a medical diagnosis and is not intended
              to replace professional medical advice, examination, or treatment. Always consult a licensed
              healthcare provider with questions about a medical condition, and seek emergency care immediately
              if your symptoms are severe.
            </p>

            <h2>11. Changes to This Policy</h2>
            <p>
              We may update this policy periodically as the Service changes. Continued use of the website or app
              after changes constitutes acceptance of the revised policy. We&rsquo;ll update the &ldquo;Last
              updated&rdquo; date above whenever we do.
            </p>

            <h2>12. Contact</h2>
            <p>
              For privacy-related inquiries, or to exercise any of the rights described above, email us at{' '}
              <strong>majidalichoudry@hotmail.com</strong>.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}