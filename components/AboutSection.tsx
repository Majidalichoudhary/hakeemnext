'use client'
import { motion } from 'framer-motion'

const pillars = [
  { icon: '📖', label: 'Educational' },
  { icon: '🔍', label: 'Evidence-Based' },
  { icon: '🤖', label: 'AI-Powered' },
  { icon: '🔒', label: 'Privacy-First' },
]

export default function AboutSection() {
  return (
    <section className="py-20 px-6 bg-[#f0f4fb]">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-[#1168ED]/12 border border-[#1168ED]/25 text-[#0d50c4] text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
            About HakeemX
          </div>

          <h2
            className="text-[#0C0C0C] mb-5 leading-tight"
            style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.65rem' }}
          >
            Making Health Information Simple.
          </h2>

          <p className="text-gray-500 leading-relaxed text-[0.96rem] mb-8">
            HakeemX helps you better understand your health through easy-to-read educational articles
            and an AI-powered symptom checker. Our goal is to improve health awareness by providing
            clear, reliable guidance to support informed decisions.{' '}
            <strong className="text-[#3c5a52]">
              HakeemX is for educational purposes only and is not a substitute for professional
              medical advice, diagnosis, or treatment.
            </strong>
          </p>

          {/* Pillars */}
          <div className="flex justify-center gap-4 flex-wrap">
            {pillars.map((p, i) => (
              <motion.div
                key={p.label}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2.5 rounded-xl text-sm font-medium text-gray-600 shadow-sm"
              >
                <span>{p.icon}</span>
                {p.label}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
