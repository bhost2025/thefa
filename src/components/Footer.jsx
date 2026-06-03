import { Link } from 'react-router-dom'
import { useSiteSettings } from '../context/SiteSettingsContext'

export default function Footer() {
  const { settings } = useSiteSettings()

  return (
    <footer className="bg-dark text-cream mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            {settings.logo_url ? (
              <div className="mb-4">
                <img src={settings.logo_url} alt="Logo" className="h-12 object-contain mb-3" />
              </div>
            ) : (
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gold flex items-center justify-center rounded">
                  <span className="text-charcoal font-serif text-lg font-bold">F</span>
                </div>
                <div>
                  <h3 className="font-serif font-bold leading-tight">The Freedom</h3>
                  <p className="font-serif font-bold text-gold text-xs leading-tight">ART</p>
                </div>
              </div>
            )}
            <p className="text-cream/70 text-sm leading-relaxed">
              Contemporary abstract art built on texture, meaning, and freedom.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-serif font-bold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="text-cream/70 hover:text-cream transition-colors">Home</Link></li>
              <li><Link to="/shop" className="text-cream/70 hover:text-cream transition-colors">Shop</Link></li>
              <li><Link to="/contact" className="text-cream/70 hover:text-cream transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="font-serif font-bold mb-4">About</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-cream/70 hover:text-cream transition-colors">Our Story</a></li>
              <li><a href="#" className="text-cream/70 hover:text-cream transition-colors">Process</a></li>
              <li><a href="#" className="text-cream/70 hover:text-cream transition-colors">Gallery</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-serif font-bold mb-4">Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="text-cream/70 hover:text-cream transition-colors">Instagram</a>
              <a href="#" className="text-cream/70 hover:text-cream transition-colors">Twitter</a>
              <a href="#" className="text-cream/70 hover:text-cream transition-colors">Email</a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-cream/20 pt-8">
          <p className="text-center text-cream/50 text-xs">
            © 2026 The Freedom Art. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
