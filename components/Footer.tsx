'use client'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#0C0C0C] to-[#0a1929] text-[#b0b8c8] pt-14 pb-8 px-6 mt-4">
      {/* Disclaimer */}
      <div className="max-w-6xl mx-auto mb-10">
        <div className="bg-[#1168ED]/10 border border-[#1168ED]/25 rounded-xl px-5 py-3.5 text-[0.82rem] text-[#6da8f5] text-center leading-relaxed">
          ⚠️ HakeemX articles are for awareness only and do not replace professional medical advice.
          Always consult a licensed healthcare provider.
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
        {/* Brand */}
        <div className="col-span-2 md:col-span-1">
          <h3 className="text-white font-bold text-lg mb-3" style={{ fontFamily: '"Playfair Display", serif' }}>
            HakeemX
          </h3>
          <p className="text-sm leading-relaxed text-[#7a90ba]">
            A symptom check app and a library of plain-language medical awareness articles built to
            help you understand your health.
          </p>
        </div>

        {/* Navigate */}
        <div>
          <h4 className="text-white text-sm font-semibold mb-4">Navigate</h4>
          {[
            { label: 'Home', href: '/' },
            { label: 'Articles', href: '/#articles' },
            { label: 'The App', href: '/#app' },
            { label: 'Contact Us', href: '/contact' },
          ].map((l) => (
            <Link key={l.href} href={l.href} className="block text-sm text-[#7a90ba] hover:text-white mb-2 transition-colors">
              {l.label}
            </Link>
          ))}
        </div>

        {/* Topics */}
        <div>
          <h4 className="text-white text-sm font-semibold mb-4">Topics</h4>
          {['Neurology', 'Oncology', 'Infectious Disease', 'Cardiology'].map((t) => (
            <Link key={t} href="/#articles" className="block text-sm text-[#7a90ba] hover:text-white mb-2 transition-colors">
              {t}
            </Link>
          ))}
        </div>

        {/* Legal */}
        <div>
          <h4 className="text-white text-sm font-semibold mb-4">Legal</h4>
          <Link href="/privacy" className="block text-sm text-[#7a90ba] hover:text-white mb-2 transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="block text-sm text-[#7a90ba] hover:text-white mb-2 transition-colors">
            Terms &amp; Conditions
          </Link>
          <Link href="/contact" className="block text-sm text-[#7a90ba] hover:text-white mb-2 transition-colors">
            Contact Us
          </Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto border-t border-white/10 pt-6 text-center text-[0.8rem] text-[#5a7a9a]">
        © 2025 HakeemX. All rights reserved. Medical content is for awareness purposes only.
      </div>
    </footer>
  )
}
