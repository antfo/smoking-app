'use client'
import { useState, useEffect } from 'react'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'Why Quit', href: '#why' },
    { label: 'The Plan', href: '#plan' },
    { label: 'Tools', href: '#tools' },
    { label: 'Stories', href: '#stories' },
    { label: 'Resources', href: '#resources' },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled
        ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-sage-100'
        : 'bg-transparent'
    }`}>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sage-400 to-sage-600 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 3C9 3 6 6 6 10c0 5 4 9 6 11 2-2 6-6 6-11 0-4-3-7-6-7z" fill="white" opacity="0.9"/>
              <path d="M12 9v6M9 12h6" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="font-display font-semibold text-sage-800 text-lg tracking-tight">
            Breathe<span className="text-sage-500">Free</span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-sage-700 hover:text-sage-500 transition-colors relative group"
            >
              {l.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-sage-400 group-hover:w-full transition-all duration-300" />
            </a>
          ))}
          <a
            href="#tracker"
            className="ml-2 px-5 py-2 rounded-full bg-sage-500 text-white text-sm font-semibold hover:bg-sage-600 transition-all hover:shadow-lg hover:shadow-sage-200 active:scale-95"
          >
            Start Today
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={`w-5 h-0.5 bg-sage-700 transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`w-5 h-0.5 bg-sage-700 transition-all ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`w-5 h-0.5 bg-sage-700 transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-sage-100 px-6 py-4 flex flex-col gap-4 shadow-lg">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="text-sage-700 font-medium py-1"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#tracker"
            onClick={() => setMenuOpen(false)}
            className="mt-1 px-5 py-2.5 rounded-full bg-sage-500 text-white text-sm font-semibold text-center"
          >
            Start Today
          </a>
        </div>
      )}
    </nav>
  )
}
