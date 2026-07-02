'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { defaultArticles } from '@/data/articles'
import type { Article } from '@/lib/types'
import ArticleCard from './ArticleCard'

export default function ArticlesSection() {
  const [articles, setArticles] = useState<Article[]>(defaultArticles)
  const [activeFilter, setActiveFilter] = useState('all')

  useEffect(() => {
    try {
      const stored = localStorage.getItem('hakeemx_articles')
      if (stored) setArticles(JSON.parse(stored))
    } catch {}
  }, [])

  const categories = ['all', ...Array.from(new Set(articles.map((a) => a.category)))]
  const filtered = activeFilter === 'all' ? articles : articles.filter((a) => a.category === activeFilter)

  return (
    <section id="articles" className="py-20 px-6 max-w-6xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
        className="mb-10"
      >
        <p
          className="text-[1.85rem] text-[#0C0C0C] mb-1"
          style={{ fontFamily: '"Playfair Display", serif' }}
        >
          Health Articles
        </p>
        <div className="w-12 h-0.5 bg-[#1168ED] rounded-full my-3" />
        <p className="text-gray-500 text-sm">Explore our library of medically reviewed awareness content</p>
      </motion.div>

      {/* Category filters */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="flex gap-2.5 flex-wrap mb-10"
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 ${
              activeFilter === cat
                ? 'bg-[#1168ED] text-white border-[#1168ED] shadow-sm shadow-blue-200'
                : 'bg-white text-gray-500 border-gray-200 hover:border-[#1168ED] hover:text-[#1168ED]'
            }`}
          >
            {cat === 'all' ? 'All Topics' : cat}
          </button>
        ))}
      </motion.div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <div className="text-5xl mb-4">📭</div>
          <p>No articles in this category yet.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((article, i) => (
            <ArticleCard key={article.id} article={article} index={i} />
          ))}
        </div>
      )}
    </section>
  )
}
