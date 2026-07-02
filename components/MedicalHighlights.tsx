'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { useState } from 'react'

const highlights = [
  {
    photo: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=700&h=380&auto=format&fit=crop&q=80',
    icon: '🔍',
    title: 'Check Your Symptoms',
    desc: 'Describe how you feel and our AI instantly identifies possible conditions in simple, clear language.',
    gradient: 'from-blue-600 to-blue-800',
    delay: 0,
  },
  {
    photo: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=700&h=380&auto=format&fit=crop&q=80',
    icon: '🌿',
    title: 'Home Remedies & Prevention',
    desc: 'Get practical home remedies and prevention tips for your condition.',
    gradient: 'from-teal-600 to-cyan-800',
    delay: 0.1,
  },
  {
    photo: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=700&h=380&auto=format&fit=crop&q=80',
    icon: '🤖',
    title: 'AI Health Awareness',
    desc: 'Our AI educates you about your health so you know when to rest, when to act, and when to see a doctor.',
    gradient: 'from-violet-600 to-purple-800',
    delay: 0.2,
  },
]

function HighlightCard({ h }: { h: typeof highlights[0] }) {
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: h.delay }}
      whileHover={{ y: -5 }}
      className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group"
    >
      {/* Image header */}
      <div className={`relative h-48 bg-gradient-to-br ${h.gradient} overflow-hidden flex items-end`}>
        {/* Real photo */}
        {!imgFailed && (
          <Image
            src={h.photo}
            alt={h.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            onError={() => setImgFailed(true)}
          />
        )}
        {/* Dark overlay so text/icon is always readable */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent z-10" />
        {/* Icon + label at the bottom */}
        <div className="relative z-20 p-4 flex items-center gap-2">
          <span className="text-2xl">{h.icon}</span>
          <span className="text-white font-semibold text-sm drop-shadow">{h.title}</span>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 bg-white">
        <p className="text-gray-500 text-sm leading-relaxed">{h.desc}</p>
      </div>
    </motion.div>
  )
}

export default function MedicalHighlights() {
  return (
    <section className="py-16 px-6 bg-white border-b border-gray-100">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-[#1168ED] mb-2">Why HakeemX</p>
          <h2 className="text-[#0C0C0C] text-2xl" style={{ fontFamily: '"Playfair Display", serif' }}>
            Trusted Medical Awareness
          </h2>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {highlights.map((h) => (
            <HighlightCard key={h.title} h={h} />
          ))}
        </div>
      </div>
    </section>
  )
}
