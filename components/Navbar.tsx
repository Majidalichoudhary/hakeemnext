'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const links = [
    { label: 'Home', href: '/' },
    { label: 'Articles', href: '/#articles' },
    { label: 'App', href: '/#app' },
    { label: 'Contact', href: '/contact' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-black/5 border-b border-gray-100'
          : 'bg-white border-b border-gray-100'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="group-hover:scale-105 transition-transform">
            <Image src="/logo.png" alt="HakeemX" width={40} height={40} className="object-contain" />
          </div>
          <span
            className="text-[1.3rem] text-[#0C0C0C]"
            style={{ fontFamily: '"Playfair Display", serif' }}
          >
            Hakeem<span className="text-[#1168ED]">X</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-sm font-medium transition-colors duration-150 ${
                pathname === l.href
                  ? 'text-[#1168ED]'
                  : 'text-gray-500 hover:text-[#1168ED]'
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/#app"
            className="bg-[#1168ED] hover:bg-[#0d50c4] text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors duration-150 shadow-sm"
          >
            Get the App
          </Link>
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden text-gray-700 text-xl p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-3 shadow-lg">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-gray-600 hover:text-[#1168ED] transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/#app"
            className="bg-[#1168ED] text-white text-sm font-semibold px-4 py-2 rounded-lg text-center"
            onClick={() => setMenuOpen(false)}
          >
            Get the App
          </Link>
        </div>
      )}
    </nav>
  )
}
