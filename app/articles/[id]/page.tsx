import type { Metadata } from 'next'
import { defaultArticles } from '@/data/articles'
import { BASE_URL, CATEGORY_KEYWORDS } from '@/lib/seo'
import ArticleDetail from '@/components/ArticleDetail'

interface Props {
  params: { id: string }
}

/* Pre-render all default articles at build time → static HTML for Google */
export function generateStaticParams() {
  return defaultArticles.map((a) => ({ id: String(a.id) }))
}

/* Dynamic meta tags per article */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const id = parseInt(params.id)
  const article = defaultArticles.find((a) => a.id === id)

  if (!article) {
    return {
      title: 'Article Not Found',
      description: 'The requested health article could not be found on HakeemX.',
      robots: { index: false },
    }
  }

  const url = `${BASE_URL}/articles/${article.id}`

  return {
    title: article.title,
    description: article.summary,
    keywords: [
      ...(CATEGORY_KEYWORDS[article.category] ?? []),
      article.category,
      'health awareness',
      'HakeemX',
    ],
    authors: [{ name: article.author }],
    alternates: { canonical: url },

    openGraph: {
      title: article.title,
      description: article.summary,
      url,
      type: 'article',
      publishedTime: new Date().toISOString(),
      authors: [article.author],
      tags: [article.category, 'health', 'medical awareness', 'HakeemX'],
      images: article.image
        ? [{ url: article.image, width: 1200, height: 630, alt: article.title }]
        : [{ url: `${BASE_URL}/logo.png`, width: 1200, height: 630, alt: article.title }],
    },

    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.summary,
      images: article.image ? [article.image] : [`${BASE_URL}/logo.png`],
    },
  }
}

export default function ArticlePage({ params }: Props) {
  const id = parseInt(params.id)
  const article = defaultArticles.find((a) => a.id === id) ?? null

  /* ── MedicalWebPage structured data ── */
  const medicalWebPageSchema = article
    ? {
        '@context': 'https://schema.org',
        '@type': 'MedicalWebPage',
        name: article.title,
        description: article.summary,
        url: `${BASE_URL}/articles/${article.id}`,
        inLanguage: 'en',
        medicalAudience: { '@type': 'PeopleAudience', audienceType: 'Patient' },
        author: { '@type': 'Organization', name: article.author, url: BASE_URL },
        publisher: {
          '@type': 'Organization',
          name: 'HakeemX',
          url: BASE_URL,
          logo: { '@type': 'ImageObject', url: `${BASE_URL}/logo.png` },
        },
        datePublished: article.date,
        lastReviewed: article.date,
        reviewedBy: { '@type': 'Organization', name: 'HakeemX Editorial Team' },
        specialty: article.category,
        image: article.image ?? `${BASE_URL}/logo.png`,
      }
    : null

  /* ── BreadcrumbList ── */
  const breadcrumbSchema = article
    ? {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
          { '@type': 'ListItem', position: 2, name: 'Health Articles', item: `${BASE_URL}/#articles` },
          { '@type': 'ListItem', position: 3, name: article.title, item: `${BASE_URL}/articles/${article.id}` },
        ],
      }
    : null

  /* ── Article schema (for Google News / Discover eligibility) ── */
  const articleSchema = article
    ? {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.summary,
        author: { '@type': 'Organization', name: article.author },
        publisher: {
          '@type': 'Organization',
          name: 'HakeemX',
          logo: { '@type': 'ImageObject', url: `${BASE_URL}/logo.png` },
        },
        datePublished: article.date,
        dateModified: article.date,
        mainEntityOfPage: { '@type': 'WebPage', '@id': `${BASE_URL}/articles/${article.id}` },
        image: article.image ?? `${BASE_URL}/logo.png`,
        articleSection: article.category,
        wordCount: article.content.replace(/<[^>]+>/g, '').split(' ').length,
      }
    : null

  return (
    <>
      {medicalWebPageSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalWebPageSchema) }}
        />
      )}
      {breadcrumbSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      )}
      {articleSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />
      )}
      <ArticleDetail id={id} serverArticle={article} />
    </>
  )
}
