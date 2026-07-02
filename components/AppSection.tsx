'use client'
import { motion } from 'framer-motion'

const steps = [
  {
    icon: '🔍',
    title: 'Select your symptoms',
    desc: 'Choose the symptoms you are experiencing from our guided list.',
  },
  {
    icon: '💬',
    title: 'Answer simple questions',
    desc: 'Respond to a few multiple choice questions about your condition.',
  },
  {
    icon: '📋',
    title: 'View your guidance',
    desc: 'Receive AI-powered health guidance tailored to your inputs.',
  },
]

export default function AppSection() {
  return (
    <section id="app" className="bg-gradient-to-br from-[#0C0C0C] to-[#0d2236] py-24 px-6 mt-4">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        {/* Copy */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <div className="inline-flex items-center gap-2 bg-[#1168ED]/20 border border-[#1168ED]/35 text-[#6da8f5] text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#6da8f5] animate-pulse" />
            The Hakeem App
          </div>

          <h2
            className="text-white mb-5 leading-tight"
            style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(1.7rem, 3.4vw, 2.3rem)' }}
          >
            Describe Your Symptoms.{' '}
            <em className="not-italic text-[#6da8f5]">Get Helpful Guidance.</em>
          </h2>

          <p className="text-[#b0b8c8] text-[0.97rem] leading-relaxed mb-8 max-w-md">
            Answer a few simple questions and Hakeem will help you better understand your symptoms
            with AI-powered guidance. Designed to support health awareness — not a substitute for
            professional medical advice.
          </p>

          {/* Steps */}
          <div className="space-y-5 mb-10">
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="flex gap-4 items-start"
              >
                <div className="w-10 h-10 rounded-xl bg-[#1168ED]/20 flex items-center justify-center text-xl flex-shrink-0">
                  {s.icon}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold mb-0.5">{s.title}</p>
                  <p className="text-[#9aaac4] text-sm leading-relaxed">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Store badges */}
          <div className="flex gap-3 flex-wrap">
            {[
              { icon: '🍎', sub: 'Download on the', name: 'App Store' },
              { icon: '🤖', sub: 'Get it on', name: 'Google Play' },
            ].map((b) => (
              <button
                key={b.name}
                className="flex items-center gap-3 bg-white/8 border border-white/18 hover:bg-white/15 px-4 py-2.5 rounded-xl transition-colors duration-200"
              >
                <span className="text-2xl">{b.icon}</span>
                <span>
                  <small className="block text-[0.62rem] text-[#9aaac4]">{b.sub}</small>
                  <strong className="block text-sm text-white">{b.name}</strong>
                </span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Phone mockup */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.15 }}
          className="flex justify-center"
        >
          <div className="w-56 bg-[#0d2236] rounded-[2rem] p-3 shadow-2xl shadow-black/50 border border-white/10">
            <div className="w-14 h-1 bg-white/15 rounded-full mx-auto mb-3" />
            <div className="bg-[#f8fafb] rounded-2xl p-4 min-h-[360px]">
              <p className="text-[0.64rem] font-semibold text-gray-400 tracking-wider mb-2">HAKEEM SYMPTOM CHECK</p>
              <div className="bg-white border border-gray-200 rounded-xl px-3 py-2.5 mb-3 text-[0.72rem] text-gray-400 flex items-center gap-1.5">
                🔍 Headache, fever...
              </div>
              <div className="flex gap-1.5 mb-3 flex-wrap">
                {['Headache', 'Fever', 'Fatigue'].map((t) => (
                  <span key={t} className="text-[0.64rem] bg-[#e8f0fd] text-[#0d50c4] font-semibold px-2.5 py-1 rounded-full">
                    {t}
                  </span>
                ))}
              </div>
              <div className="bg-white border border-gray-200 rounded-xl p-3">
                <p className="text-[0.72rem] font-semibold text-[#0C0C0C] mb-2">Health Guidance</p>
                {['Possible Causes', 'Prevention Tips', 'Home Remedies'].map((r) => (
                  <div key={r} className="flex justify-between items-center py-1.5 border-t border-dashed border-gray-100 first:border-0">
                    <span className="text-[0.62rem] text-[#0d50c4] font-medium">{r}</span>
                    <span className="text-[0.58rem] text-gray-300">→</span>
                  </div>
                ))}
              </div>
              {/* Animated pulse dot to show "live" */}
              <div className="flex items-center gap-1.5 mt-3">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[0.6rem] text-gray-400">AI analysis active</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
