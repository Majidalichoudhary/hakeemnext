'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { defaultArticles } from '@/data/articles'
import type { Article } from '@/lib/types'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

interface Props {
  id: number
  serverArticle: Article | null
}

export default function ArticleDetail({ id, serverArticle }: Props) {
  /* Start with server-provided article so content is immediately available */
  const [article, setArticle] = useState<Article | null>(serverArticle)

  useEffect(() => {
    /* Merge localStorage (admin-added articles) */
    try {
      const stored = localStorage.getItem('hakeemx_articles')
      if (stored) {
        const all: Article[] = JSON.parse(stored)
        const found = all.find((a) => a.id === id)
        if (found) setArticle(found)
      }
    } catch {}
  }, [id])

  if (!article) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center pt-20">
          <div className="text-center text-gray-400">
            <div className="text-6xl mb-4">🔍</div>
            <h1 className="text-lg font-semibold text-gray-600 mb-2">Article Not Found</h1>
            <p className="text-sm mb-6">The health article you&apos;re looking for doesn&apos;t exist.</p>
            <Link href="/" className="text-[#1168ED] font-medium hover:underline">
              ← Back to Articles
            </Link>
          </div>
        </div>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />

      {/* ── Breadcrumb (visible + semantic) ── */}
      <nav aria-label="Breadcrumb" className="pt-20 pb-0 px-6 max-w-2xl mx-auto">
        <ol className="flex items-center gap-1.5 text-xs text-gray-400 flex-wrap" itemScope itemType="https://schema.org/BreadcrumbList">
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <Link href="/" className="hover:text-[#1168ED] transition-colors" itemProp="item">
              <span itemProp="name">Home</span>
            </Link>
            <meta itemProp="position" content="1" />
          </li>
          <li aria-hidden="true">›</li>
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <Link href="/#articles" className="hover:text-[#1168ED] transition-colors" itemProp="item">
              <span itemProp="name">Health Articles</span>
            </Link>
            <meta itemProp="position" content="2" />
          </li>
          <li aria-hidden="true">›</li>
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem" className="text-gray-600 font-medium truncate max-w-[200px]">
            <span itemProp="name">{article.title}</span>
            <meta itemProp="position" content="3" />
          </li>
        </ol>
      </nav>

      <main className="pb-20 px-6" id="main-content">
        <div className="max-w-2xl mx-auto pt-6">

          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            itemScope
            itemType="https://schema.org/MedicalWebPage"
          >
            {/* Hero image */}
            <div className={`relative h-64 rounded-2xl bg-gradient-to-br ${article.gradient} mb-8 overflow-hidden`}>
              {article.image && (
                <Image
                  src={article.image}
                  alt={`${article.title} – health awareness article`}
                  fill
                  className="object-cover"
                  priority
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              <span className="absolute bottom-5 left-5 text-5xl" role="img" aria-hidden="true">
                {article.emoji}
              </span>
            </div>

            {/* Category tag */}
            <div className="flex items-center gap-3 mb-3">
              <span className="inline-block bg-[#e8f0fd] text-[#1168ED] text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full">
                {article.category}
              </span>
            </div>

            {/* Title — H1 with itemProp for schema */}
            <h1
              itemProp="name"
              className="text-[#0C0C0C] leading-snug mb-4"
              style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(1.6rem, 4vw, 2.2rem)' }}
            >
              {article.title}
            </h1>

            {/* Intro / description (hidden, for schema) */}
            <meta itemProp="description" content={article.summary} />

            {/* Article meta */}
            <div className="flex items-center gap-3 text-sm text-gray-400 mb-8 flex-wrap pb-6 border-b border-gray-100">
              <span itemProp="author" itemScope itemType="https://schema.org/Organization">
                <span className="sr-only">Author: </span>
                <span itemProp="name">✍️ {article.author}</span>
              </span>
              <span className="w-1 h-1 rounded-full bg-gray-200" aria-hidden="true" />
              <time dateTime={article.date}>📅 {article.date}</time>
              <span className="w-1 h-1 rounded-full bg-gray-200" aria-hidden="true" />
              <span>⏱ {article.readTime} read</span>
            </div>

            {/* Article body */}
            <div
              className="article-body"
              itemProp="text"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />

            {/* Medical disclaimer */}
            <div
              role="note"
              aria-label="Medical Disclaimer"
              className="mt-10 p-4 bg-orange-50 border-l-4 border-orange-300 rounded-r-xl text-sm text-orange-800 leading-relaxed"
            >
              ⚠️ <strong>Medical Disclaimer:</strong> This article is for awareness and educational
              purposes only. It is not a substitute for professional medical advice, diagnosis, or
              treatment. Always consult your doctor or a qualified healthcare provider.
            </div>

            {/* Related articles */}
            <RelatedArticles currentId={article.id} category={article.category} />
          </motion.article>
        </div>
      </main>
      <Footer />
    </>
  )
}

function RelatedArticles({ currentId, category }: { currentId: number; category: string }) {
  const related = defaultArticles.filter((a) => a.id !== currentId && a.category === category).slice(0, 2)
  const others  = defaultArticles.filter((a) => a.id !== currentId && a.category !== category).slice(0, 2 - related.length)
  const items   = [...related, ...others]

  if (items.length === 0) return null

  return (
    <section className="mt-14" aria-label="Related articles">
      <h2
        className="text-lg font-semibold text-[#0C0C0C] mb-5"
        style={{ fontFamily: '"Playfair Display", serif' }}
      >
        Related Articles
      </h2>
      <div className="grid sm:grid-cols-2 gap-4">
        {items.map((a) => (
          <Link
            key={a.id}
            href={`/articles/${a.id}`}
            className="flex gap-3 p-4 bg-white border border-gray-100 rounded-xl hover:border-[#1168ED]/30 hover:shadow-sm transition-all group"
          >
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${a.gradient} flex items-center justify-center text-xl flex-shrink-0`}>
              {a.emoji}
            </div>
            <div>
              <p className="text-xs text-[#1168ED] font-semibold uppercase tracking-wide mb-1">{a.category}</p>
              <p className="text-sm font-medium text-[#0C0C0C] leading-snug group-hover:text-[#1168ED] transition-colors line-clamp-2">
                {a.title}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
