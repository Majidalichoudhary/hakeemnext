'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import type { Article } from '@/lib/types'

export default function ArticleCard({ article, index }: { article: Article; index: number }) {
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className="group"
    >
      <Link href={`/articles/${article.id}`} className="block h-full">
        <article className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-black/8 transition-shadow duration-300 h-full flex flex-col">
          {/* Card image */}
          <div className={`relative h-48 bg-gradient-to-br ${article.gradient} overflow-hidden flex-shrink-0`}>
            {/* Real photo */}
            {article.image && !imgFailed && (
              <Image
                src={article.image}
                alt={article.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                onError={() => setImgFailed(true)}
              />
            )}
            {/* Gradient overlay — always shows, darkens the photo bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
            {/* Emoji + category at bottom */}
            <div className="absolute bottom-3 left-3 flex items-center gap-2 z-10">
              <span className="text-2xl">{article.emoji}</span>
              <span className="text-white/90 text-xs font-semibold uppercase tracking-wider bg-white/15 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/20">
                {article.category}
              </span>
            </div>
          </div>

          {/* Body */}
          <div className="p-5 flex flex-col flex-1">
            <h3 className="font-semibold text-[#0C0C0C] text-[1rem] leading-snug mb-2 group-hover:text-[#1168ED] transition-colors">
              {article.title}
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-1">{article.summary}</p>
            <div className="flex items-center justify-between text-xs text-gray-400 pt-3 border-t border-gray-50">
              <span>{article.date}</span>
              <span className="flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {article.readTime} read
              </span>
              <span className="text-[#1168ED] font-semibold">Read →</span>
            </div>
          </div>
        </article>
      </Link>
    </motion.div>
  )
}
