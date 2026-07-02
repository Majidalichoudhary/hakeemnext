import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: '404 – Page Not Found',
  description: 'The page you are looking for does not exist on HakeemX.',
  robots: { index: false },
}

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen flex items-center justify-center px-6 pt-20 bg-[#f8fafb]" id="main-content">
        <div className="text-center max-w-md">
          <div className="text-7xl mb-6">🏥</div>
          <h1
            className="text-3xl text-[#0C0C0C] mb-3"
            style={{ fontFamily: '"Playfair Display", serif' }}
          >
            Page Not Found
          </h1>
          <p className="text-gray-500 mb-8 leading-relaxed text-sm">
            The page you&apos;re looking for doesn&apos;t exist. Try browsing our health articles or return to the home page.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link
              href="/"
              className="bg-[#1168ED] hover:bg-[#0d50c4] text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm"
            >
              Go Home
            </Link>
            <Link
              href="/#articles"
              className="border border-gray-200 text-gray-600 hover:border-[#1168ED] hover:text-[#1168ED] font-semibold px-6 py-3 rounded-xl transition-colors text-sm"
            >
              Browse Articles
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
