import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'

// Modal component for full image view
function ImageModal({ image, title, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80" onClick={onClose}>
      <div className="relative max-w-4xl max-h-[90vh] bg-white p-4" onClick={e => e.stopPropagation()}>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-black text-white w-8 h-8 flex items-center justify-center text-xl"
        >
          ✕
        </button>
        <img src={image} alt={title} className="w-full h-full object-contain" />
      </div>
    </div>
  )
}

// Legacy fallback data - only used if API fails
const legacyArtworks = [
  {
    id: 1,
    title: 'The Infinite Stars',
    artist: 'The Freedom Art Collective',
    price: 450,
    image: 'https://thefreedomart.com/wp-content/uploads/2026/04/The-Infinite-Stars-the-freedom-art-3.webp',
    images: [
      'https://thefreedomart.com/wp-content/uploads/2026/04/The-Infinite-Stars-the-freedom-art-3.webp',
      'https://thefreedomart.com/wp-content/uploads/2026/04/The-Infinite-Stars-the-freedom-art-3.webp',
    ],
    roomMockup: 'https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=1200&h=800&fit=crop',
    technique: 'Mixed Media on Canvas',
    dimensions: '36" x 48"',
    width: 36,
    height: 48,
    year: 2025,
    description: 'A stunning exploration of texture and color, this piece combines multiple mediums to create depth and movement. The golden and blue tones evoke both celestial wonder and earthly warmth.',
    materials: ['Canvas', 'Acrylic', 'Mixed Media', 'Gold Leaf'],
    care: 'Hang in a well-lit area away from direct sunlight. Dust gently with a soft cloth.',
    inStock: true
  },
  {
    id: 2,
    title: 'Color Baby',
    artist: 'The Freedom Art Collective',
    price: 380,
    image: 'https://thefreedomart.com/wp-content/uploads/2026/04/Photo-Sep-02-2025-11-01-33-AM-300x300.webp',
    images: [
      'https://thefreedomart.com/wp-content/uploads/2026/04/Photo-Sep-02-2025-11-01-33-AM-300x300.webp',
      'https://thefreedomart.com/wp-content/uploads/2026/04/Photo-Sep-02-2025-11-01-33-AM-300x300.webp',
    ],
    roomMockup: 'https://images.unsplash.com/photo-1577720643272-265b434be8cf?w=1200&h=800&fit=crop',
    technique: 'Acrylic & Texture',
    dimensions: '30" x 40"',
    width: 30,
    height: 40,
    year: 2025,
    description: 'Vibrant and expressive, this piece captures the energy of creation itself. Layered textures and bold color choices make this work come alive in any space.',
    materials: ['Canvas', 'Acrylic', 'Textured Medium'],
    care: 'Keep away from moisture. Ideal for interior spaces with controlled climate.',
    inStock: true
  },
  {
    id: 3,
    title: 'Man in The Box',
    artist: 'The Freedom Art Collective',
    price: 520,
    image: 'https://thefreedomart.com/wp-content/uploads/2026/04/Photo-Sep-02-2025-10-52-57-AM-300x300.webp',
    images: [
      'https://thefreedomart.com/wp-content/uploads/2026/04/Photo-Sep-02-2025-10-52-57-AM-300x300.webp',
      'https://thefreedomart.com/wp-content/uploads/2026/04/Photo-Sep-02-2025-10-52-57-AM-300x300.webp',
    ],
    roomMockup: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&h=800&fit=crop',
    technique: 'Mixed Media',
    dimensions: '40" x 50"',
    width: 40,
    height: 50,
    year: 2025,
    description: 'A powerful statement piece exploring themes of constraint and freedom. The interplay of light and shadow creates a mesmerizing visual experience.',
    materials: ['Canvas', 'Mixed Media', 'Acrylic', 'Collage Elements'],
    care: 'Professional framing recommended. Protect from direct sunlight.',
    inStock: true
  },
  {
    id: 4,
    title: 'But the Spirit',
    artist: 'The Freedom Art Collective',
    price: 490,
    image: 'https://thefreedomart.com/wp-content/uploads/2026/04/But-the-spirit-The-Freedon-art-3-300x300.webp',
    images: [
      'https://thefreedomart.com/wp-content/uploads/2026/04/But-the-spirit-The-Freedon-art-3-300x300.webp',
      'https://thefreedomart.com/wp-content/uploads/2026/04/But-the-spirit-The-Freedon-art-3-300x300.webp',
    ],
    roomMockup: 'https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=1200&h=800&fit=crop',
    technique: 'Canvas & Layers',
    dimensions: '35" x 45"',
    width: 35,
    height: 45,
    year: 2025,
    description: 'Ethereal and moving, this work captures the essence of spiritual freedom. Multiple layers of paint and texture create a sense of depth and contemplation.',
    materials: ['Canvas', 'Acrylic', 'Oil', 'Mixed Texture'],
    care: 'Suitable for any interior. Rotate display seasonally to ensure even aging.',
    inStock: true
  },
  {
    id: 5,
    title: 'Love is Free',
    artist: 'The Freedom Art Collective',
    price: 410,
    image: 'https://thefreedomart.com/wp-content/uploads/2026/04/LOVEISFREE.webp',
    images: [
      'https://thefreedomart.com/wp-content/uploads/2026/04/LOVEISFREE.webp',
      'https://thefreedomart.com/wp-content/uploads/2026/04/LOVEISFREE.webp',
    ],
    roomMockup: 'https://images.unsplash.com/photo-1577720643272-265b434be8cf?w=1200&h=800&fit=crop',
    technique: 'Contemporary Mix',
    dimensions: '32" x 42"',
    width: 32,
    height: 42,
    year: 2025,
    description: 'A celebration of freedom and emotion expressed through bold colors and dynamic composition. This piece radiates warmth and positive energy.',
    materials: ['Canvas', 'Acrylic', 'Watercolor', 'Ink'],
    care: 'Keep in a cool, dry place. Avoid excessive heat sources nearby.',
    inStock: true
  },
  {
    id: 6,
    title: 'Abstract Harmony',
    artist: 'The Freedom Art Collective',
    price: 475,
    image: 'https://images.unsplash.com/photo-1578301978162-7aae4d755744?w=600&h=700&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1578301978162-7aae4d755744?w=600&h=700&fit=crop',
      'https://images.unsplash.com/photo-1578301978162-7aae4d755744?w=600&h=700&fit=crop',
    ],
    roomMockup: 'https://images.unsplash.com/photo-1578926078328-1e4b5e4f5f5c?w=1200&h=800&fit=crop',
    technique: 'Mixed Media on Canvas',
    dimensions: '38" x 48"',
    width: 38,
    height: 48,
    year: 2025,
    description: 'A harmonious blend of geometric shapes and organic forms, creating a visual symphony. The interplay of warm and cool tones brings movement and depth to the composition.',
    materials: ['Canvas', 'Acrylic', 'Ink', 'Gold Leaf'],
    care: 'Protect from direct sunlight. Display in temperature-controlled environments.',
    inStock: true
  },
  {
    id: 7,
    title: 'Untitled #7',
    artist: 'The Freedom Art Collective',
    price: 395,
    image: 'https://images.unsplash.com/photo-1577720624288-2f45c8c64800?w=600&h=700&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1577720624288-2f45c8c64800?w=600&h=700&fit=crop',
      'https://images.unsplash.com/photo-1577720624288-2f45c8c64800?w=600&h=700&fit=crop',
    ],
    roomMockup: 'https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=1200&h=800&fit=crop',
    technique: 'Acrylic on Canvas',
    dimensions: '28" x 36"',
    width: 28,
    height: 36,
    year: 2025,
    description: 'An exploration of negative space and form, where simplicity speaks volumes. This minimalist approach reveals the power of restraint and intentional composition.',
    materials: ['Canvas', 'Acrylic', 'Matte Finish'],
    care: 'Ideal for modern minimalist interiors. Avoid humid environments.',
    inStock: true
  },
  {
    id: 8,
    title: 'Essence of Motion',
    artist: 'The Freedom Art Collective',
    price: 520,
    image: 'https://images.unsplash.com/photo-1578926078328-1e4b5e4f5f5c?w=600&h=700&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1578926078328-1e4b5e4f5f5c?w=600&h=700&fit=crop',
      'https://images.unsplash.com/photo-1578926078328-1e4b5e4f5f5c?w=600&h=700&fit=crop',
    ],
    roomMockup: 'https://images.unsplash.com/photo-1577720643272-265b434be8cf?w=1200&h=800&fit=crop',
    technique: 'Mixed Media with Texture',
    dimensions: '42" x 50"',
    width: 42,
    height: 50,
    year: 2025,
    description: 'Capturing the dynamic energy of movement through layered techniques. Bold brushstrokes and vibrant colors create a sense of motion frozen in time.',
    materials: ['Canvas', 'Acrylic', 'Texture Paste', 'Oil'],
    care: 'Professional installation recommended. Protect from moisture.',
    inStock: true
  },
  {
    id: 9,
    title: 'Chromatic Dreams',
    artist: 'The Freedom Art Collective',
    price: 450,
    image: 'https://images.unsplash.com/photo-1578301978162-7aae4d755744?w=600&h=750&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1578301978162-7aae4d755744?w=600&h=750&fit=crop',
      'https://images.unsplash.com/photo-1578301978162-7aae4d755744?w=600&h=750&fit=crop',
    ],
    roomMockup: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&h=800&fit=crop',
    technique: 'Acrylic & Watercolor',
    dimensions: '34" x 46"',
    width: 34,
    height: 46,
    year: 2025,
    description: 'A dreamlike exploration of color relationships and emotional resonance. Soft transitions between hues create a meditative visual experience.',
    materials: ['Canvas', 'Acrylic', 'Watercolor', 'Varnish'],
    care: 'Hang in well-lit spaces. Rotate seasonally to prevent fading.',
    inStock: true
  },
  {
    id: 10,
    title: 'Layered Perspectives',
    artist: 'The Freedom Art Collective',
    price: 485,
    image: 'https://images.unsplash.com/photo-1578926078328-1e4b5e4f5f5c?w=600&h=750&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1578926078328-1e4b5e4f5f5c?w=600&h=750&fit=crop',
      'https://images.unsplash.com/photo-1578926078328-1e4b5e4f5f5c?w=600&h=750&fit=crop',
    ],
    roomMockup: 'https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=1200&h=800&fit=crop',
    technique: 'Collage & Mixed Media',
    dimensions: '36" x 48"',
    width: 36,
    height: 48,
    year: 2025,
    description: 'Multiple layers reveal different meanings as you look deeper. This piece challenges perception and invites contemplation from every angle.',
    materials: ['Canvas', 'Mixed Media', 'Collage', 'Acrylic'],
    care: 'Avoid direct contact with moisture. Best in climate-controlled spaces.',
    inStock: true
  },
  {
    id: 11,
    title: 'Urban Canvas',
    artist: 'The Freedom Art Collective',
    price: 420,
    image: 'https://images.unsplash.com/photo-1577720643272-265b434be8cf?w=600&h=700&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1577720643272-265b434be8cf?w=600&h=700&fit=crop',
      'https://images.unsplash.com/photo-1577720643272-265b434be8cf?w=600&h=700&fit=crop',
    ],
    roomMockup: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&h=800&fit=crop',
    technique: 'Acrylic on Canvas',
    dimensions: '30" x 40"',
    width: 30,
    height: 40,
    year: 2025,
    description: 'Inspired by the energy of city life, this piece captures the raw aesthetic of urban environments. Stark contrasts and bold lines create visual interest.',
    materials: ['Canvas', 'Acrylic', 'Spray Paint', 'Ink'],
    care: 'Perfect for contemporary spaces. Protect from extreme temperatures.',
    inStock: true
  },
  {
    id: 12,
    title: 'Reflection Series #1',
    artist: 'The Freedom Art Collective',
    price: 510,
    image: 'https://images.unsplash.com/photo-1578301978162-7aae4d755744?w=600&h=800&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1578301978162-7aae4d755744?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1578301978162-7aae4d755744?w=600&h=800&fit=crop',
    ],
    roomMockup: 'https://images.unsplash.com/photo-1577720643272-265b434be8cf?w=1200&h=800&fit=crop',
    technique: 'Acrylic & Gold Leaf',
    dimensions: '40" x 52"',
    width: 40,
    height: 52,
    year: 2025,
    description: 'This series explores the concept of reflection through mirrored compositions and luminous surfaces. Gold leaf accents create subtle points of light.',
    materials: ['Canvas', 'Acrylic', 'Gold Leaf', 'Varnish'],
    care: 'Display in galleries or premium interiors. Avoid harsh lighting.',
    inStock: true
  },
  {
    id: 13,
    title: 'Texture & Form',
    artist: 'The Freedom Art Collective',
    price: 465,
    image: 'https://images.unsplash.com/photo-1578926078328-1e4b5e4f5f5c?w=600&h=800&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1578926078328-1e4b5e4f5f5c?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1578926078328-1e4b5e4f5f5c?w=600&h=800&fit=crop',
    ],
    roomMockup: 'https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=1200&h=800&fit=crop',
    technique: 'Relief Painting',
    dimensions: '32" x 44"',
    width: 32,
    height: 44,
    year: 2025,
    description: 'Three-dimensional elements create shadow and depth. The tactile nature invites viewers to appreciate the work from multiple perspectives.',
    materials: ['Canvas', 'Acrylic', 'Modeling Paste', 'Mixed Texture'],
    care: 'Handle with care due to raised elements. Dust gently with soft brush.',
    inStock: true
  },
  {
    id: 14,
    title: 'Infinite Loop',
    artist: 'The Freedom Art Collective',
    price: 440,
    image: 'https://images.unsplash.com/photo-1577720643272-265b434be8cf?w=600&h=800&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1577720643272-265b434be8cf?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1577720643272-265b434be8cf?w=600&h=800&fit=crop',
    ],
    roomMockup: 'https://images.unsplash.com/photo-1577720624288-2f45c8c64800?w=1200&h=800&fit=crop',
    technique: 'Acrylic on Canvas',
    dimensions: '36" x 46"',
    width: 36,
    height: 46,
    year: 2025,
    description: 'Repetitive patterns create a hypnotic rhythm that draws the eye deeper. The circular motifs suggest continuity and eternal cycles.',
    materials: ['Canvas', 'Acrylic', 'Matte & Gloss Finish'],
    care: 'Ideal for living spaces. Keep away from direct heat sources.',
    inStock: true
  },
  {
    id: 15,
    title: 'Genesis',
    artist: 'The Freedom Art Collective',
    price: 545,
    image: 'https://images.unsplash.com/photo-1578301978162-7aae4d755744?w=600&h=750&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1578301978162-7aae4d755744?w=600&h=750&fit=crop',
      'https://images.unsplash.com/photo-1578301978162-7aae4d755744?w=600&h=750&fit=crop',
    ],
    roomMockup: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&h=800&fit=crop',
    technique: 'Mixed Media Masterpiece',
    dimensions: '44" x 54"',
    width: 44,
    height: 54,
    year: 2025,
    description: 'The largest piece in the collection, Genesis represents a culmination of techniques and ideas. A powerful statement about creation and transformation.',
    materials: ['Canvas', 'Acrylic', 'Oil', 'Gold Leaf', 'Mixed Media'],
    care: 'Professional installation required. Best viewed from multiple distances.',
    inStock: true
  },
]

export default function Product() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [artwork, setArtwork] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)
  const [paymentLoading, setPaymentLoading] = useState(false)
  const [error, setError] = useState('')
  const [showImageModal, setShowImageModal] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [viewMode, setViewMode] = useState('product')

  useEffect(() => {
    fetchProduct()
  }, [id])

  const fetchProduct = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/products/${id}`)
      if (response.ok) {
        const data = await response.json()
        // Transform API response to match expected format
        const product = {
          ...data,
          image: data.image_url,
          images: data.image_url ? [data.image_url] : [],
          roomMockup: data.room_mockup_url || 'https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=1200&h=800&fit=crop',
          width: data.width || 36,
          height: data.height || 48,
          materials: data.materials || [],
          care: data.care_instructions || 'Handle with care'
        }
        setArtwork(product)
      } else {
        // Fallback to legacy data if API fails
        const legacy = legacyArtworks.find(a => a.id === parseInt(id))
        setArtwork(legacy)
      }
    } catch (err) {
      console.error('Error fetching product:', err)
      const legacy = legacyArtworks.find(a => a.id === parseInt(id))
      setArtwork(legacy)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream">
        <div className="text-center">
          <p className="text-lg text-gray-600">Loading product...</p>
        </div>
      </div>
    )
  }

  if (!artwork) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream">
        <div className="text-center">
          <h1 className="text-4xl font-serif mb-4">Work not found</h1>
          <button
            onClick={() => navigate('/shop')}
            className="btn-primary"
          >
            Back to Shop
          </button>
        </div>
      </div>
    )
  }

  const handlePayPalPayment = async () => {
    setPaymentLoading(true)
    try {
      // TODO: Implement PayPal integration
      // This would typically:
      // 1. Create an order on your backend
      // 2. Initialize PayPal client-side payment
      // 3. Handle payment confirmation

      const response = await fetch('/api/create-paypal-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: artwork.id,
          quantity: quantity,
          amount: artwork.price * quantity
        })
      })

      if (response.ok) {
        const { orderId } = await response.json()
        // Redirect to PayPal or open PayPal modal
        console.log('PayPal Order ID:', orderId)
        // window.location.href = `/checkout/${orderId}`
      }
    } catch (error) {
      console.error('Payment error:', error)
    } finally {
      setPaymentLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-cream">
      {/* Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <button
          onClick={() => navigate('/shop')}
          className="text-gold hover:text-charcoal transition-colors mb-8"
        >
          ← Back to Shop
        </button>
      </div>

      {/* Image Modal */}
      {showImageModal && (
        <ImageModal
          image={artwork.image}
          title={artwork.title}
          onClose={() => setShowImageModal(false)}
        />
      )}

      {/* Product Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery Section */}
          <div className="flex flex-col gap-6">
            {/* View Mode Tabs */}
            <div className="flex gap-4 border-b border-gray-300">
              <button
                onClick={() => setViewMode('product')}
                className={`pb-3 font-serif font-bold uppercase tracking-widest transition-colors ${
                  viewMode === 'product'
                    ? 'text-charcoal border-b-2 border-gold'
                    : 'text-gray-500 hover:text-charcoal'
                }`}
              >
                Artwork
              </button>
              <button
                onClick={() => setViewMode('room')}
                className={`pb-3 font-serif font-bold uppercase tracking-widest transition-colors ${
                  viewMode === 'room'
                    ? 'text-charcoal border-b-2 border-gold'
                    : 'text-gray-500 hover:text-charcoal'
                }`}
              >
                In Room
              </button>
            </div>

            {/* Product Images Gallery */}
            {viewMode === 'product' && (
              <div className="bg-gray-100 rounded-lg overflow-hidden flex flex-col">
                <div className="flex-1 flex items-center justify-center min-h-96 p-8">
                  <div
                    className="relative flex items-center justify-center w-full h-full"
                    style={{
                      aspectRatio: `${artwork.width} / ${artwork.height}`
                    }}
                  >
                    <img
                      src={artwork.images[currentImageIndex]}
                      alt={`${artwork.title} - Image ${currentImageIndex + 1}`}
                      className="max-w-full max-h-full object-contain hover:scale-105 transition-transform duration-500 cursor-pointer"
                      onClick={() => setShowImageModal(true)}
                    />
                  </div>
                </div>

                {/* Gallery Navigation */}
                {artwork.images.length > 1 && (
                  <div className="flex items-center justify-between gap-4 p-4 bg-white border-t border-gray-200">
                    <button
                      onClick={() => setCurrentImageIndex(Math.max(0, currentImageIndex - 1))}
                      disabled={currentImageIndex === 0}
                      className="w-10 h-10 flex items-center justify-center border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      ←
                    </button>

                    <div className="flex gap-2">
                      {artwork.images.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentImageIndex(idx)}
                          className={`w-2 h-2 rounded-full transition-colors ${
                            idx === currentImageIndex ? 'bg-gold' : 'bg-gray-300 hover:bg-gray-400'
                          }`}
                          aria-label={`Go to image ${idx + 1}`}
                        />
                      ))}
                    </div>

                    <button
                      onClick={() => setCurrentImageIndex(Math.min(artwork.images.length - 1, currentImageIndex + 1))}
                      disabled={currentImageIndex === artwork.images.length - 1}
                      className="w-10 h-10 flex items-center justify-center border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      →
                    </button>
                  </div>
                )}

                <button
                  onClick={() => setShowImageModal(true)}
                  className="w-full py-3 bg-charcoal text-cream text-sm font-serif uppercase tracking-widest hover:bg-gold hover:text-charcoal transition-all duration-300"
                >
                  View Full Size
                </button>
              </div>
            )}

            {/* Room Mockup Display */}
            {viewMode === 'room' && (
              <div className="bg-gray-100 rounded-lg overflow-hidden flex flex-col">
                <div className="flex-1 flex items-center justify-center min-h-96">
                  <img
                    src={artwork.roomMockup}
                    alt={`${artwork.title} in a room`}
                    className="max-w-full max-h-full object-contain hover:scale-105 transition-transform duration-500 cursor-pointer"
                    onClick={() => setShowImageModal(true)}
                  />
                </div>
                <div className="p-4 bg-white text-center text-gray-600 text-sm italic">
                  See how this artwork looks in a space
                </div>
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            {/* Title & Meta */}
            <div className="mb-8">
              <h1 className="text-5xl font-serif font-bold mb-4">{artwork.title}</h1>
              <p className="text-gray-600 text-lg mb-2">By {artwork.artist}</p>
              <p className="text-gold text-sm uppercase tracking-widest">{artwork.technique}</p>
            </div>

            {/* Price */}
            <div className="mb-8 pb-8 border-b border-gray-300">
              <p className="text-4xl font-serif font-bold text-charcoal">${artwork.price}</p>
            </div>

            {/* Description */}
            <div className="mb-8 pb-8 border-b border-gray-300">
              <p className="text-gray-700 text-lg leading-relaxed">
                {artwork.description}
              </p>
            </div>

            {/* Specifications */}
            <div className="mb-8 pb-8 border-b border-gray-300">
              <h3 className="font-serif text-xl font-bold mb-4">Specifications</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Dimensions</span>
                  <span className="font-bold">{artwork.dimensions}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Year</span>
                  <span className="font-bold">{artwork.year}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Materials</span>
                  <span className="font-bold">{artwork.materials.join(', ')}</span>
                </div>
              </div>
            </div>

            {/* Care */}
            <div className="mb-8 pb-8 border-b border-gray-300">
              <h3 className="font-serif text-xl font-bold mb-4">Care Instructions</h3>
              <p className="text-gray-700">{artwork.care}</p>
            </div>

            {/* Stock Status */}
            <div className="mb-8">
              <p className={`text-sm font-bold uppercase tracking-widest ${
                artwork.inStock ? 'text-green-600' : 'text-red-600'
              }`}>
                {artwork.inStock ? '✓ In Stock' : 'Out of Stock'}
              </p>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="mb-8">
              <label className="block text-sm font-bold uppercase tracking-widest mb-4">
                Quantity
              </label>
              <div className="flex items-center gap-4 mb-8">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
                >
                  −
                </button>
                <span className="text-xl font-bold w-8 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
                >
                  +
                </button>
              </div>

              {/* PayPal Payment Button */}
              <button
                onClick={handlePayPalPayment}
                disabled={loading || !artwork.inStock}
                className="w-full btn-primary"
              >
                {loading ? 'Processing...' : 'Pay with PayPal'}
              </button>
            </div>

            {/* Trust Signals */}
            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
              <div>
                <p className="font-bold mb-1">✓ Certificate</p>
                <p className="text-xs">Authenticity Verified</p>
              </div>
              <div>
                <p className="font-bold mb-1">✓ Shipping</p>
                <p className="text-xs">Worldwide Delivery</p>
              </div>
              <div>
                <p className="font-bold mb-1">✓ Returns</p>
                <p className="text-xs">30-Day Guarantee</p>
              </div>
              <div>
                <p className="font-bold mb-1">✓ Support</p>
                <p className="text-xs">24/7 Customer Care</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
