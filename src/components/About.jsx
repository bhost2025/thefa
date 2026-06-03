import { useEffect, useState } from 'react'

export default function About() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const features = [
    {
      icon: '✨',
      title: 'Handcrafted Abstracts',
      description: 'Each piece is unique, created with intention and artistic vision.'
    },
    {
      icon: '🎨',
      title: 'Contemporary Materials',
      description: 'Mixed media techniques combining traditional and modern approaches.'
    },
    {
      icon: '✓',
      title: 'Collector Certified',
      description: 'Authenticity verified. Every work comes with certificate of authenticity.'
    }
  ]

  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Text Content */}
          <div className={`transition-all duration-1000 ${
            isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}>
            <h2 className="section-title text-left mb-8">
              Art Without Explanation
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              The Freedom Art chooses anonymity as part of its creative language. Let the work exist without distraction—art is about expression, not recognition.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Each piece exists as a statement. No noise. No excess. Just form, texture, and meaning.
            </p>
            <p className="text-gray-600 text-base leading-relaxed">
              Driven by a deep love for creation, constantly working, experimenting, and pushing ideas forward. Music is one of the strongest influences—lyrics often become the foundation of each concept, shaping both mood and meaning.
            </p>
          </div>

          {/* Image */}
          <div className={`relative h-96 rounded-lg overflow-hidden shadow-lg transition-all duration-1000 delay-200 ${
            isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
          }`}>
            <img
              src="https://thefreedomart.com/wp-content/uploads/2026/04/The-Infinite-Stars-the-freedom-art-3.webp"
              alt="The Freedom Art Studio"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-gray-200 pt-12">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className={`text-center transition-all duration-1000 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="font-serif text-xl font-bold mb-3 text-charcoal">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
