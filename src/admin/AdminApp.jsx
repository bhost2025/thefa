import { useState } from 'react'
import { Navigate, Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import { logout, getUsername } from './adminApi'
import { useSiteSettings } from '../context/SiteSettingsContext'
import DashboardPage from './DashboardPage'
import ProductsPage from './ProductsPage'
import ProductFormPage from './ProductFormPage'
import SettingsPage from './SettingsPage'
import MessagesPage from './MessagesPage'
import OrdersPage from './OrdersPage'
import NewsletterPage from './NewsletterPage'

export default function AdminApp() {
  const navigate = useNavigate()
  const location = useLocation()
  const username = getUsername()
  const { settings } = useSiteSettings()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/admin/login')
  }

  const menuItems = [
    { path: 'dashboard', label: '🏠 Dashboard', icon: '📊' },
    { path: 'products', label: '🖼 Products', icon: '🎨' },
    { path: 'orders', label: '📦 Orders', icon: '📦' },
    { path: 'messages', label: '💬 Messages', icon: '💭' },
    { path: 'newsletter', label: '📧 Newsletter', icon: '📬' },
    { path: 'settings', label: '⚙️ Settings', icon: '⚙️' }
  ]

  const isActive = (path) => location.pathname === path

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className={`fixed md:static inset-y-0 left-0 z-50 w-64 bg-charcoal text-cream transition-transform md:translate-x-0 ${
        menuOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        {/* Header Sidebar */}
        <div className="p-6 border-b border-cream/20">
          {settings.logo_url ? (
            <img src={settings.logo_url} alt="Logo" className="h-12 object-contain mb-3" />
          ) : (
            <div className="text-2xl font-serif font-bold mb-1">F</div>
          )}
          <h2 className="font-serif text-lg font-bold">Admin</h2>
          <p className="text-cream/60 text-sm mt-2">{username}</p>
        </div>

        {/* Menu */}
        <nav className="pt-6">
          {menuItems.map((item) => (
            <button
              key={item.path}
              onClick={() => {
                navigate(item.path)
                setMenuOpen(false)
              }}
              className={`w-full text-left px-6 py-3 transition-colors ${
                isActive(item.path)
                  ? 'bg-gold text-charcoal font-bold'
                  : 'text-cream hover:bg-charcoal/50'
              }`}
            >
              {item.label}
            </button>
          ))}

          <div className="border-t border-cream/20 mt-6 pt-6">
            <button
              onClick={handleLogout}
              className="w-full text-left px-6 py-3 text-cream hover:bg-red-600 transition-colors"
            >
              🚪 Logout
            </button>
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top Bar */}
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-2xl text-charcoal"
          >
            ☰
          </button>
          <h1 className="text-2xl font-serif font-bold text-charcoal">The Freedom Art Admin</h1>
          <div className="w-8"></div>
        </div>

        {/* Page Content */}
        <div className="flex-1 p-6">
          <Routes>
            <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/new" element={<ProductFormPage />} />
            <Route path="/products/:id/edit" element={<ProductFormPage />} />
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/messages" element={<MessagesPage />} />
            <Route path="/newsletter" element={<NewsletterPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
          </Routes>
        </div>
      </div>

      {/* Overlay para cerrar menu en móvil */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/50 md:hidden z-40"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </div>
  )
}
