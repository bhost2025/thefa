import { useState, useEffect } from 'react'
import { getSubscribers } from './adminApi'

export default function NewsletterPage() {
  const [subscribers, setSubscribers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchSubscribers()
  }, [])

  const fetchSubscribers = async () => {
    try {
      const data = await getSubscribers()
      setSubscribers(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const downloadCSV = () => {
    if (subscribers.length === 0) {
      alert('No subscribers to download')
      return
    }

    const csv = [
      ['Email', 'Subscription Date'],
      ...subscribers.map(sub => [
        sub.email,
        new Date(sub.created_at).toLocaleDateString()
      ])
    ]
      .map(row => row.join(','))
      .join('\n')

    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `subscribers-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  if (loading) {
    return <div className="text-center py-12">Loading...</div>
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-serif font-bold text-charcoal">Newsletter Subscribers</h2>
        <button
          onClick={downloadCSV}
          className="px-4 py-2 bg-gold text-charcoal font-bold rounded hover:bg-gold/80"
        >
          📥 Download CSV
        </button>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {/* Subscribers Table */}
      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="w-full">
          <thead className="bg-charcoal text-cream">
            <tr>
              <th className="px-4 py-3 text-left">Email</th>
              <th className="px-4 py-3 text-left">Subscribed Date</th>
              <th className="px-4 py-3 text-center">Status</th>
            </tr>
          </thead>
          <tbody>
            {subscribers.length === 0 ? (
              <tr>
                <td colSpan="3" className="px-4 py-8 text-center text-gray-500">
                  No subscribers yet
                </td>
              </tr>
            ) : (
              subscribers.map((subscriber, idx) => (
                <tr key={subscriber.id} className={idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                  <td className="px-4 py-3 text-sm">{subscriber.email}</td>
                  <td className="px-4 py-3 text-sm">
                    {new Date(subscriber.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded text-xs font-semibold">
                      Active
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <p className="text-gray-600 text-sm mt-4">Total: {subscribers.length} subscriber{subscribers.length !== 1 ? 's' : ''}</p>
    </div>
  )
}
