import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      // TODO: Replace with actual API endpoint
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      })

      if (response.ok) {
        setMessage('✓ Thanks for subscribing!')
        setEmail('')
        setTimeout(() => setMessage(''), 3000)
      }
    } catch (error) {
      setMessage('Error subscribing. Please try again.')
      console.error('Newsletter error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-dark text-cream">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="section-title text-cream mb-6">
          Collect Art. Not Noise.
        </h2>
        <p className="text-xl text-cream/80 mb-12">
          Get access to new works, limited releases, and selected pieces before they are available publicly.
        </p>

        {/* Newsletter Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="px-6 py-4 bg-transparent border-b border-cream/50 text-cream placeholder-cream/50 focus:outline-none focus:border-cream transition-colors"
          />

          <button
            type="submit"
            disabled={loading}
            className="mt-4 px-8 py-4 bg-cream text-dark font-serif uppercase tracking-widest text-sm font-bold hover:bg-gold transition-all duration-300 disabled:opacity-50"
          >
            {loading ? 'Subscribing...' : 'Subscribe'}
          </button>

          {message && (
            <p className={`mt-4 text-sm ${message.startsWith('✓') ? 'text-green-400' : 'text-red-400'}`}>
              {message}
            </p>
          )}
        </form>

        <p className="mt-6 text-xs text-cream/60">
          We respect your privacy. Unsubscribe at any time.
        </p>
      </div>
    </section>
  )
}
