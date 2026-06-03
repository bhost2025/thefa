import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://thefreedomart.com/wp-content/uploads/2026/04/The-Infinite-Stars-the-freedom-art-3.webp')`,
          backgroundAttachment: 'fixed'
        }}
      />

      {/* Dark Overlay for text readability */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent opacity-60"></div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Main Title */}
        <h1 className={`hero-title text-white mb-6 transition-all duration-1000 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          Where Texture Meets Freedom
        </h1>

        {/* Subtitle */}
        <p className={`text-xl md:text-2xl text-white/95 mb-8 max-w-3xl mx-auto transition-all duration-1000 delay-200 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          Discover art built on meaning, not trends
        </p>

        {/* Description */}
        <p className={`text-lg text-white/85 mb-12 max-w-2xl mx-auto transition-all duration-1000 delay-300 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          Contemporary abstract paintings and limited edition prints. Each piece exists as a statement—no noise, no excess, just form, texture, and meaning.
        </p>

        {/* CTA Buttons */}
        <div className={`flex flex-col sm:flex-row gap-6 justify-center transition-all duration-1000 delay-500 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <Link to="/shop" className="px-6 py-3 bg-white text-charcoal font-serif uppercase tracking-widest text-sm font-bold hover:bg-gold transition-all duration-300 cursor-pointer">
            Explore Collection
          </Link>
          <button className="px-6 py-3 border-2 border-white text-white font-serif uppercase tracking-widest text-sm hover:bg-white hover:text-charcoal transition-all duration-300 cursor-pointer">
            Learn More
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-1000 delay-700 ${
        isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}>
        <div className="flex flex-col items-center gap-2">
          <span className="text-white/60 text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-6 h-10 border-2 border-white/60 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-white/60 rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </div>
    </div>
  )
}
