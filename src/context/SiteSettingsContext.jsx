import { createContext, useContext, useState, useEffect } from 'react'

const SiteSettingsContext = createContext()

export function SiteSettingsProvider({ children }) {
  const [settings, setSettings] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/settings')
      if (response.ok) {
        const data = await response.json()
        setSettings(data)

        // Update favicon if provided
        if (data.favicon_url) {
          const faviconLink = document.querySelector("link[rel*='icon']") || document.createElement('link')
          faviconLink.rel = 'icon'
          faviconLink.type = 'image/svg+xml'
          faviconLink.href = data.favicon_url
          if (!document.querySelector("link[rel*='icon']")) {
            document.head.appendChild(faviconLink)
          }
        }
      }
    } catch (error) {
      console.error('Error fetching settings:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <SiteSettingsContext.Provider value={{ settings, loading }}>
      {children}
    </SiteSettingsContext.Provider>
  )
}

export function useSiteSettings() {
  const context = useContext(SiteSettingsContext)
  if (!context) {
    throw new Error('useSiteSettings debe ser usado dentro de SiteSettingsProvider')
  }
  return context
}
