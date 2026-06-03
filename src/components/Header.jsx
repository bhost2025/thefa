import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useSiteSettings } from '../context/SiteSettingsContext'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { settings } = useSiteSettings()

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            {settings.logo_url ? (
              <img src={settings.logo_url} alt="Logo" className="h-12 object-contain" />
            ) : (
              <>
                <div className="w-12 h-12 bg-charcoal flex items-center justify-center rounded-lg shadow-md group-hover:shadow-lg group-hover:bg-gold transition-all">
                  <span className="text-cream font-serif text-xl font-bold group-hover:text-charcoal transition-colors">F</span>
                </div>
                <div className="hidden sm:flex flex-col">
                  <span className="font-serif font-bold text-charcoal leading-tight">The Freedom</span>
                  <span className="font-serif font-bold text-gold text-sm leading-tight">ART</span>
                </div>
              </>
            )}
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8 items-center">
            <Link to="/" className="font-serif uppercase text-sm tracking-widest hover:text-gold transition-colors">
              Home
            </Link>
            <Link to="/shop" className="font-serif uppercase text-sm tracking-widest hover:text-gold transition-colors">
              Shop
            </Link>
            <Link to="/contact" className="font-serif uppercase text-sm tracking-widest hover:text-gold transition-colors">
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-2">
            <Link to="/" className="block font-serif uppercase text-sm tracking-widest py-2 hover:text-gold transition-colors">
              Home
            </Link>
            <Link to="/shop" className="block font-serif uppercase text-sm tracking-widest py-2 hover:text-gold transition-colors">
              Shop
            </Link>
            <Link to="/contact" className="block font-serif uppercase text-sm tracking-widest py-2 hover:text-gold transition-colors">
              Contact
            </Link>
          </div>
        )}
      </nav>
    </header>
  )
}
