import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function Shop() {
  const [artworks, setArtworks] = useState([])
  const [loading, setLoading] = useState(true)
  const [hoveredId, setHoveredId] = useState(null)
  const [sortBy, setSortBy] = useState('featured')
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    fetchProducts()
    setIsLoaded(true)
  }, [])

  const fetchProducts = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/products')
      if (response.ok) {
        const data = await response.json()
        setArtworks(data)
      }
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  const sortedArtworks = [...artworks].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price
    if (sortBy === 'price-high') return b.price - a.price
    if (sortBy === 'newest') return b.year - a.year
    return 0
  })

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <div className="bg-charcoal text-cream py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-serif font-bold mb-4">Shop</h1>
          <p className="text-cream/80 max-w-2xl">
            Browse our complete collection of original contemporary abstract paintings and limited edition prints.
          </p>
        </div>
      </div>

      {/* Shop Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading ? (
          <div className="text-center py-12">Loading artworks...</div>
        ) : (
          <>
        {/* Filters */}
        <div className="mb-8 flex justify-between items-center">
          <p className="text-gray-600">{sortedArtworks.length} works available</p>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded bg-white text-charcoal font-serif"
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="newest">Newest</option>
          </select>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedArtworks.map((artwork, idx) => (
            <Link
              key={artwork.id}
              to={`/product/${artwork.id}`}
              className={`art-card aspect-square cursor-pointer transition-all duration-1000 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${idx * 50}ms` }}
              onMouseEnter={() => setHoveredId(artwork.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="relative w-full h-full bg-gray-100">
                <img
                  src={artwork.image_url || 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%23e5e7eb" width="400" height="400"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" dy=".3em" fill="%23999" font-size="16"%3EImage not available%3C/text%3E%3C/svg%3E'}
                  alt={artwork.title}
                  className="art-card-image"
                  onError={(e) => {
                    e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%23e5e7eb" width="400" height="400"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" dy=".3em" fill="%23999" font-size="16"%3EImage not available%3C/text%3E%3C/svg%3E'
                  }}
                />

                <div className={`absolute inset-0 bg-black/60 flex flex-col justify-end p-6 transition-opacity duration-300 ${
                  hoveredId === artwork.id ? 'opacity-100' : 'opacity-0'
                }`}>
                  <h3 className="font-serif text-2xl text-cream mb-2">{artwork.title}</h3>
                  <p className="text-cream/80 text-sm mb-1">{artwork.technique}</p>
                  <p className="text-cream/80 text-sm mb-3">{artwork.dimensions}</p>
                  <p className="text-cream font-bold text-lg">${parseFloat(artwork.price).toFixed(2)}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
          </>
        )}
      </div>
    </div>
  )
}
