
import { useState } from 'react'

const navLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Catalog', href: '#catalog' },
  { label: 'How We Work', href: '#how-we-work' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contacts', href: '#contact' },
]

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-brand-border/80 bg-brand-ivory/90 backdrop-blur-xl">

      <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 lg:px-12">

        {/* Brand Logo */}
        <a href="#" className="flex items-center">
          <img
            src="/images/nexora-logo.png"
            alt="NEXORA Logo"
            className="h-12 w-auto object-contain"
          />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-brand-muted transition-colors duration-300 hover:text-brand-petrol"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-lg bg-brand-petrol px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-charcoal md:inline-flex"
        >
          Let's Talk
          <span aria-hidden="true">↗</span>
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          className="text-2xl text-brand-charcoal transition-colors hover:text-brand-petrol md:hidden"
        >
          {isMenuOpen ? '✕' : '☰'}
        </button>

      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="flex flex-col gap-5 border-t border-brand-border bg-brand-ivory px-6 py-6 md:hidden">

          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="text-sm font-medium text-brand-muted transition-colors hover:text-brand-petrol"
            >
              {link.label}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setIsMenuOpen(false)}
            className="rounded-lg bg-brand-petrol px-5 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-brand-charcoal"
          >
            Let's Talk ↗
          </a>

        </div>
      )}

    </header>
  )
}

export default Navbar
