import type { Metadata } from 'next'
import { BASE_URL } from '@/lib/seo'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
title: 'Terms & Conditions',
description:
'Read the HakeemX Terms & Conditions governing the use of our AI health assistant, symptom checker, health reports, and related services.',
keywords: [
'HakeemX terms',
'health app terms',
'symptom checker terms',
'AI health assistant',
'medical disclaimer',
],
alternates: { canonical: `${BASE_URL}/terms` },
robots: { index: true, follow: false },
openGraph: {
title: 'Terms & Conditions | HakeemX',
description:
'Understand the rules, limitations, and medical disclaimer for using HakeemX.',
url: `${BASE_URL}/terms`,
type: 'website',
},
}

export default function TermsPage() {
return (
<> <Navbar />

```
  <main
    className="pt-24 pb-20 px-6 min-h-screen bg-[#f8fafb]"
    id="main-content"
  >
    <div className="max-w-3xl mx-auto">
      <h1
        className="text-[#0C0C0C] mb-2"
        style={{
          fontFamily: '"Playfair Display", serif',
          fontSize: '2rem',
        }}
      >
        Terms &amp; Conditions
      </h1>

      <p className="text-sm text-gray-400 mb-6">
        Last updated: July 2026
      </p>

      <div className="w-10 h-0.5 bg-[#1168ED] rounded-full mb-8" />

      <div className="prose bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">

        <p>
          By accessing or using HakeemX, you agree to these Terms &
          Conditions. If you do not agree, please discontinue use of our
          website, mobile applications, and related services.
        </p>

        <h2>1. About HakeemX</h2>

        <p>
          HakeemX is an AI-powered health assistant that provides symptom
          assessments, educational health information, symptom tracking,
          AI-generated reports, timeline history, PDF exports, profile
          management, and healthcare provider discovery features.
        </p>

        <h2>2. Important Medical Disclaimer</h2>

        <p>
          HakeemX is not a doctor, hospital, healthcare provider, emergency
          service, or medical device.
        </p>

        <p>
          HakeemX does not diagnose, treat, cure, prevent, or manage any
          disease or medical condition.
        </p>

        <p>
          All information, reports, assessments, suggestions, symptom
          insights, severity indicators, home remedies, and AI-generated
          content are provided solely for informational and educational
          purposes.
        </p>

        <p>
          Information provided by HakeemX should never be used as a
          substitute for professional medical advice, diagnosis, or
          treatment.
        </p>

        <p>
          Always consult a qualified healthcare professional regarding any
          medical concern.
        </p>

        <p>
          If you believe you are experiencing a medical emergency, seek
          immediate medical attention or contact emergency services.
        </p>

        <h2>3. AI-Generated Information</h2>

        <p>
          HakeemX may use artificial intelligence to generate health-related
          information based on user-provided inputs.
        </p>

        <p>
          AI-generated information may be incomplete, inaccurate, outdated,
          or unsuitable for your specific circumstances.
        </p>

        <p>
          Users acknowledge that AI-generated content should not be relied
          upon for medical decisions and should always be independently
          verified by qualified healthcare professionals.
        </p>

        <h2>4. User Responsibilities</h2>

        <p>You agree to:</p>

        <ul>
          <li>Provide accurate information where possible.</li>
          <li>Use HakeemX only for lawful purposes.</li>
          <li>Not misuse, disrupt, or attempt unauthorized access to the platform.</li>
          <li>Consult healthcare professionals when medical advice is needed.</li>
        </ul>

        <h2>5. User Profiles and Health Data</h2>

        <p>
          HakeemX may allow users to create and manage multiple profiles,
          save assessment history, store symptom information, and generate
          reports for personal use.
        </p>

        <p>
          Users are responsible for maintaining the confidentiality of their
          account credentials and profile information.
        </p>

        <h2>6. Nearby Doctor and Healthcare Provider Information</h2>

        <p>
          HakeemX may display healthcare providers, clinics, hospitals, or
          other medical facilities using third-party mapping or location
          services.
        </p>

        <p>
          HakeemX does not endorse, verify, recommend, rate, or guarantee
          any healthcare provider displayed through the platform.
        </p>

        <h2>7. Home Remedies and Health Tips</h2>

        <p>
          Any home remedies, wellness suggestions, or health tips provided
          by HakeemX are intended for general educational purposes only.
        </p>

        <p>
          Such information should not replace professional medical advice or
          treatment.
        </p>

        <h2>8. Intellectual Property</h2>

        <p>
          All content, software, branding, designs, reports, graphics,
          trademarks, logos, and materials associated with HakeemX remain
          the property of HakeemX and are protected by applicable laws.
        </p>

        <h2>9. Limitation of Liability</h2>

        <p>
          To the fullest extent permitted by law, HakeemX shall not be
          liable for any direct, indirect, incidental, consequential,
          special, or punitive damages resulting from:
        </p>

        <ul>
          <li>Use of the platform.</li>
          <li>Reliance on AI-generated information.</li>
          <li>Medical decisions made by users.</li>
          <li>Service interruptions or technical issues.</li>
          <li>Data loss or inaccuracies.</li>
        </ul>

        <h2>10. No Warranty</h2>

        <p>
          HakeemX is provided on an "as is" and "as available" basis
          without warranties of any kind, express or implied.
        </p>

        <p>
          We do not guarantee the accuracy, reliability, completeness, or
          availability of any information or service.
        </p>

        <h2>11. Changes to Services</h2>

        <p>
          We may modify, suspend, discontinue, or update any feature,
          functionality, content, or service at any time without notice.
        </p>

        <h2>12. Changes to Terms</h2>

        <p>
          We reserve the right to update these Terms & Conditions at any
          time. Continued use of HakeemX after changes are posted
          constitutes acceptance of the revised terms.
        </p>

        <h2>13. Governing Law</h2>

        <p>
          These Terms & Conditions shall be governed by the laws of
          Pakistan. Any disputes shall be subject to the jurisdiction of
          the courts of Pakistan.
        </p>

        <h2>14. Contact Us</h2>

        <p>
          For questions regarding these Terms & Conditions, contact us at:
        </p>

        <p>
          <strong>majidalichoudry@hotmail.com</strong>
        </p>

      </div>
    </div>
  </main>

  <Footer />
</>

)
}
