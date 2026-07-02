'use client'
import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import AnimatedCounter from './AnimatedCounter'

const slides = [
  {
    src: "https://images.unsplash.com/photo-1576089172869-4f5f6f315620?w=1600&h=900&fit=crop&q=80",
    tag: "Digital Healthcare",
  },
  {
    src: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=1600&h=900&fit=crop&q=80",
    tag: "Mobile Health",
  },
  {
    src: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=1600&h=900&fit=crop&q=80",
    tag: "Health Assessment",
  },
  {
    src: "https://images.unsplash.com/photo-1576671081837-49000212a370?w=1600&h=900&fit=crop&q=80",
    tag: "Telemedicine",
  },
  {
    src: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1600&h=900&fit=crop&q=80",
    tag: "Health Awareness",
  },
];
const floatingIcons = [
  { icon: '🏥', top: '18%', left: '5%',   dur: '7s',   delay: '0s',   size: '2rem'  },
  { icon: '🩺', top: '28%', right: '6%',  dur: '6s',   delay: '1s',   size: '1.9rem'},
  { icon: '💊', top: '62%', left: '4%',   dur: '8s',   delay: '2s',   size: '1.7rem'},
  { icon: '🔬', top: '68%', right: '5%',  dur: '5.5s', delay: '0.5s', size: '1.9rem'},
  { icon: '🧬', top: '42%', left: '2%',   dur: '9s',   delay: '1.5s', size: '1.6rem'},
  { icon: '❤️', top: '52%', right: '3%',  dur: '6.5s', delay: '2.5s', size: '1.8rem'},
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Hero({ articleCount }: { articleCount: number }) {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)

  const goNext = useCallback(() => setCurrent((c) => (c + 1) % slides.length), [])
  const goPrev = useCallback(() => setCurrent((c) => (c - 1 + slides.length) % slides.length), [])

  /* Auto-advance every 5 s; pause on hover */
  useEffect(() => {
    if (paused) return
    const id = setInterval(goNext, 5000)
    return () => clearInterval(id)
  }, [paused, goNext])

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 pb-24"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* ── Background image slider ── */}
      <AnimatePresence mode="sync">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.3, ease: 'easeInOut' }}
          className="absolute inset-0 z-0"
        >
          <Image
            src={slides[current].src}
            alt={slides[current].tag}
            fill
            className="object-cover"
            priority={current === 0}
          />
        </motion.div>
      </AnimatePresence>

      {/* ── Layered dark overlay for readability ── */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/75 via-black/60 to-black/85" />
      {/* Subtle blue tint in the middle */}
      <div className="absolute inset-0 z-10 bg-[#1168ED]/8" />

      {/* ── Floating medical icons ── */}
      {floatingIcons.map((ic, i) => (
        <div
          key={i}
          className="float-icon absolute select-none pointer-events-none opacity-25 z-20"
          style={{
            top: ic.top,
            left:  (ic as { left?: string }).left,
            right: (ic as { right?: string }).right,
            fontSize: ic.size,
            ['--dur'   as string]: ic.dur,
            ['--delay' as string]: ic.delay,
          }}
        >
          {ic.icon}
        </div>
      ))}

      {/* ── Hero text content ── */}
      <div className="relative z-30 text-center px-6 max-w-3xl mx-auto w-full">

        {/* Dynamic badge — changes with each slide */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`badge-${current}`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.35 }}
            className="inline-flex items-center gap-2 bg-[#1168ED]/25 border border-[#1168ED]/45 text-[#6da8f5] text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#6da8f5] animate-pulse" />
            {slides[current].tag}
          </motion.div>
        </AnimatePresence>

        {/* Main headline */}
        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="text-white mb-5 leading-[1.18]"
          style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(2rem, 5.5vw, 3.4rem)' }}
        >
          Check Your Symptoms.{' '}
          <em className="not-italic text-[#6da8f5]">Learn About Your Health.</em>
        </motion.h1>

        {/* Sub-text */}
        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="text-[#c8d0de] text-lg leading-relaxed mb-9 max-w-xl mx-auto"
        >
          Use the Hakeem app to understand your symptoms with AI and explore plain-language health
          awareness articles on common conditions, symptoms, and prevention.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="flex gap-3 justify-center flex-wrap mb-16"
        >
          <Link
            href="/#app"
            className="bg-[#1168ED] hover:bg-[#0d50c4] text-white font-semibold px-7 py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-blue-900/40 hover:shadow-blue-900/60 hover:-translate-y-0.5"
          >
            Get the App
          </Link>
          <Link
            href="/#articles"
            className="border border-white/30 hover:bg-white/12 text-white font-semibold px-7 py-3.5 rounded-xl transition-all duration-200 backdrop-blur-sm"
          >
            Browse Articles
          </Link>
        </motion.div>

        {/* Animated stats */}
        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="flex justify-center gap-10 flex-wrap"
        >
          {[
            { value: articleCount, suffix: '+', label: 'Articles Published' },
            { value: 6, suffix: '+',            label: 'Health Topics' },
            { value: 100, suffix: '%',           label: 'Educational Content' },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl font-bold text-white mb-1">
                <AnimatedCounter target={s.value} suffix={s.suffix} />
              </div>
              <div className="text-xs text-[#7a90ba] font-medium">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ── Prev arrow ── */}
      <button
        onClick={goPrev}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/30 hover:bg-black/55 border border-white/20 flex items-center justify-center text-white text-2xl transition-all duration-200 backdrop-blur-sm hover:scale-110"
      >
        ‹
      </button>

      {/* ── Next arrow ── */}
      <button
        onClick={goNext}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/30 hover:bg-black/55 border border-white/20 flex items-center justify-center text-white text-2xl transition-all duration-200 backdrop-blur-sm hover:scale-110"
      >
        ›
      </button>

      {/* ── Dot navigation ── */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex items-center gap-2.5 z-30">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`rounded-full transition-all duration-400 ${
              i === current
                ? 'w-8 h-2.5 bg-[#1168ED] shadow-md shadow-blue-500/50'
                : 'w-2.5 h-2.5 bg-white/35 hover:bg-white/60'
            }`}
          />
        ))}
      </div>

      {/* ── Slide counter (top-right corner) ── */}
      <div className="absolute top-20 right-6 z-30 text-white/50 text-xs font-mono tabular-nums">
        {String(current + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
      </div>

      {/* ── ECG line ── */}
      <div className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none overflow-hidden z-20">
        <svg viewBox="0 0 1200 64" preserveAspectRatio="none" className="w-full h-full">
          <path
            className="ecg-path"
            d="M0,48 L80,48 L100,48 L115,16 L130,48 L145,48 L175,4 L185,64 L195,48 L290,48 L325,16 L340,48 L385,4 L395,64 L405,48 L500,48 L535,16 L550,48 L595,4 L605,64 L615,48 L710,48 L745,16 L760,48 L805,4 L815,64 L825,48 L920,48 L955,16 L970,48 L1015,4 L1025,64 L1035,48 L1200,48"
            fill="none"
            stroke="#1168ED"
            strokeWidth="2"
            strokeOpacity="0.7"
          />
        </svg>
      </div>
    </section>
  )
}
