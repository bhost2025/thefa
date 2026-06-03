import { useState, useEffect } from 'react'
import { getSettings, updateSettings, uploadImage } from './adminApi'

export default function SettingsPage() {
  const [settings, setSettings] = useState({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const data = await getSettings()
      setSettings(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (key, value) => {
    setSettings({ ...settings, [key]: value })
  }

  const handleLogoUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    setUploading(true)
    try {
      const result = await uploadImage(file)
      setSettings({ ...settings, logo_url: result.url })
      setSuccess('Logo uploaded successfully')
      setTimeout(() => setSuccess(''), 3000)
    } catch (err) {
      setError('Error uploading logo: ' + err.message)
    } finally {
      setUploading(false)
    }
  }

  const handleFaviconUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    setUploading(true)
    try {
      const result = await uploadImage(file)
      setSettings({ ...settings, favicon_url: result.url })
      setSuccess('Favicon uploaded successfully')
      setTimeout(() => setSuccess(''), 3000)
    } catch (err) {
      setError('Error uploading favicon: ' + err.message)
    } finally {
      setUploading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSaving(true)

    try {
      await updateSettings(settings)
      setSuccess('Configuración actualizada correctamente')
      setTimeout(() => setSuccess(''), 3000)
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <div className="text-center py-12">Loading settings...</div>
  }

  return (
    <div>
      <h2 className="text-3xl font-serif font-bold text-charcoal mb-8">Site Settings</h2>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-8 max-w-2xl space-y-6">
        {/* SEO Section */}
        <div>
          <h3 className="text-xl font-serif font-bold text-charcoal mb-4 pb-4 border-b">SEO & Meta Tags</h3>

          <div className="mb-4">
            <label className="block text-sm font-bold text-charcoal mb-2">Meta Title (for Search Results)</label>
            <input
              type="text"
              value={settings.meta_title || ''}
              onChange={(e) => handleChange('meta_title', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-gold"
            />
            <p className="text-xs text-gray-500 mt-1">Appears in Google search results</p>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-bold text-charcoal mb-2">Meta Description</label>
            <textarea
              value={settings.meta_description || ''}
              onChange={(e) => handleChange('meta_description', e.target.value)}
              rows="2"
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-gold"
            />
            <p className="text-xs text-gray-500 mt-1">Description in search results (max 160 characters)</p>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-bold text-charcoal mb-2">Meta Keywords</label>
            <input
              type="text"
              value={settings.meta_keywords || ''}
              onChange={(e) => handleChange('meta_keywords', e.target.value)}
              placeholder="palabra1, palabra2, palabra3"
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-gold"
            />
          </div>
        </div>

        {/* Hero Section */}
        <div>
          <h3 className="text-xl font-serif font-bold text-charcoal mb-4 pb-4 border-b">Home Page (Hero Section)</h3>

          <div className="mb-4">
            <label className="block text-sm font-bold text-charcoal mb-2">Main Title</label>
            <input
              type="text"
              value={settings.hero_title || ''}
              onChange={(e) => handleChange('hero_title', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-gold"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-bold text-charcoal mb-2">Subtitle</label>
            <input
              type="text"
              value={settings.hero_subtitle || ''}
              onChange={(e) => handleChange('hero_subtitle', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-gold"
            />
          </div>
        </div>

        {/* Branding */}
        <div>
          <h3 className="text-xl font-serif font-bold text-charcoal mb-4 pb-4 border-b">Branding</h3>

          <div className="mb-4">
            <label className="block text-sm font-bold text-charcoal mb-2">Site Logo</label>
            {settings.logo_url && (
              <div className="mb-4">
                <img src={settings.logo_url} alt="Logo" className="h-16 object-contain" />
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              onChange={handleLogoUpload}
              disabled={uploading}
              className="w-full px-4 py-2 border border-gray-300 rounded"
            />
            {uploading && <p className="text-sm text-gray-600 mt-2">Uploading...</p>}
            <p className="text-xs text-gray-500 mt-1">Current URL: {settings.logo_url || 'Not set'}</p>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-bold text-charcoal mb-2">Site Favicon</label>
            {settings.favicon_url && (
              <div className="mb-4">
                <img src={settings.favicon_url} alt="Favicon" className="w-8 h-8 object-contain" />
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              onChange={handleFaviconUpload}
              disabled={uploading}
              className="w-full px-4 py-2 border border-gray-300 rounded"
            />
            {uploading && <p className="text-sm text-gray-600 mt-2">Uploading...</p>}
            <p className="text-xs text-gray-500 mt-1">Current URL: {settings.favicon_url || 'Not set'}</p>
          </div>
        </div>

        {/* Contact & Social */}
        <div>
          <h3 className="text-xl font-serif font-bold text-charcoal mb-4 pb-4 border-b">Contact & Social Media</h3>

          <div className="mb-4">
            <label className="block text-sm font-bold text-charcoal mb-2">Contact Email</label>
            <input
              type="email"
              value={settings.contact_email || ''}
              onChange={(e) => handleChange('contact_email', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-gold"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-bold text-charcoal mb-2">Instagram URL</label>
            <input
              type="url"
              value={settings.instagram_url || ''}
              onChange={(e) => handleChange('instagram_url', e.target.value)}
              placeholder="https://instagram.com/..."
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-gold"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-bold text-charcoal mb-2">Twitter URL</label>
            <input
              type="url"
              value={settings.twitter_url || ''}
              onChange={(e) => handleChange('twitter_url', e.target.value)}
              placeholder="https://twitter.com/..."
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-gold"
            />
          </div>
        </div>

        {/* Save Button */}
        <div className="pt-4">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2 bg-charcoal text-cream font-bold rounded hover:bg-gold hover:text-charcoal transition-all disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  )
}
