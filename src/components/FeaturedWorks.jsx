import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const artworks = [
  {
    id: 1,
    title: 'The Infinite Stars',
    artist: 'The Freedom Art Collective',
    price: 450,
    image: 'https://thefreedomart.com/wp-content/uploads/2026/04/The-Infinite-Stars-the-freedom-art-3.webp',
    technique: 'Mixed Media on Canvas'
  },
  {
    id: 2,
    title: 'Color Baby',
    artist: 'The Freedom Art Collective',
    price: 380,
    image: 'https://thefreedomart.com/wp-content/uploads/2026/04/Photo-Sep-02-2025-11-01-33-AM-300x300.webp',
    technique: 'Acrylic & Texture'
  },
  {
    id: 3,
    title: 'Man in The Box',
    artist: 'The Freedom Art Collective',
    price: 520,
    image: 'https://thefreedomart.com/wp-content/uploads/2026/04/Photo-Sep-02-2025-10-52-57-AM-300x300.webp',
    technique: 'Mixed Media'
  },
  {
    id: 4,
    title: 'But the Spirit',
    artist: 'The Freedom Art Collective',
    price: 490,
    image: 'https://thefreedomart.com/wp-content/uploads/2026/04/But-the-spirit-The-Freedon-art-3-300x300.webp',
    technique: 'Canvas & Layers'
  },
  {
    id: 5,
    title: 'Love is Free',
    artist: 'The Freedom Art Collective',
    price: 410,
    image: 'https://thefreedomart.com/wp-content/uploads/2026/04/LOVEISFREE.webp',
    technique: 'Contemporary Mix'
  },
]

export default function FeaturedWorks() {
  const [hoveredId, setHoveredId] = useState(null)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Title */}
      <div className="text-center mb-16">
        <h2 className={`section-title transition-all duration-1000 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          Featured Works
        </h2>
        <p className={`text-lg text-gray-600 max-w-2xl mx-auto transition-all duration-1000 delay-200 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          Curated collection of original contemporary abstract paintings and limited edition prints
        </p>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {artworks.map((artwork, idx) => (
          <Link
            key={artwork.id}
            to={`/product/${artwork.id}`}
            className={`art-card aspect-square cursor-pointer transition-all duration-1000 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionDelay: `${idx * 100}ms` }}
            onMouseEnter={() => setHoveredId(artwork.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            {/* Image Container */}
            <div className="relative w-full h-full bg-gray-100">
              <img
                src={artwork.image}
                alt={artwork.title}
                className="art-card-image"
                onError={(e) => {
                  e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="300" height="300"%3E%3Crect fill="%23e5e7eb" width="300" height="300"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" dy=".3em" fill="%23999" font-size="14"%3EImage not available%3C/text%3E%3C/svg%3E'
                }}
              />

              {/* Overlay */}
              <div className={`absolute inset-0 bg-black/60 flex flex-col justify-end p-6 transition-opacity duration-300 ${
                hoveredId === artwork.id ? 'opacity-100' : 'opacity-0'
              }`}>
                <h3 className="font-serif text-2xl text-cream mb-2">{artwork.title}</h3>
                <p className="text-cream/80 text-sm mb-3">{artwork.technique}</p>
                <p className="text-cream font-bold text-lg">${artwork.price}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* View All */}
      <div className="text-center mt-16">
        <Link to="/shop" className="btn-primary">
          View All Works
        </Link>
      </div>
    </section>
  )
}
