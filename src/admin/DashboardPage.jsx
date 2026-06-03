import { useState, useEffect } from 'react'
import { getDashboardStats } from './adminApi'

export default function DashboardPage() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const data = await getDashboardStats()
      setStats(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="text-center py-12">Loading statistics...</div>
  }

  if (error) {
    return <div className="text-center py-12 text-red-600">{error}</div>
  }

  return (
    <div>
      <h2 className="text-3xl font-serif font-bold text-charcoal mb-8">Dashboard</h2>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {/* Total Products */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-4xl font-bold text-gold mb-2">{stats?.totalProducts || 0}</div>
          <p className="text-gray-600">Products in catalog</p>
        </div>

        {/* Pending Orders */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-4xl font-bold text-blue-600 mb-2">{stats?.pendingOrders || 0}</div>
          <p className="text-gray-600">Pending orders</p>
        </div>

        {/* Unread Messages */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-4xl font-bold text-orange-600 mb-2">{stats?.unreadMessages || 0}</div>
          <p className="text-gray-600">Unread messages</p>
        </div>

        {/* Subscribers */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-4xl font-bold text-green-600 mb-2">{stats?.totalSubscribers || 0}</div>
          <p className="text-gray-600">Newsletter subscribers</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-xl font-serif font-bold text-charcoal mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a
            href="new"
            className="block p-4 border-2 border-gold hover:bg-gold hover:text-charcoal transition-all rounded text-center font-bold text-charcoal"
          >
            + New Product
          </a>
          <a
            href="../messages"
            className="block p-4 border-2 border-charcoal hover:bg-charcoal hover:text-cream transition-all rounded text-center font-bold text-charcoal"
          >
            View Messages ({stats?.unreadMessages || 0})
          </a>
          <a
            href="../settings"
            className="block p-4 border-2 border-charcoal hover:bg-charcoal hover:text-cream transition-all rounded text-center font-bold text-charcoal"
          >
            Edit SEO Settings
          </a>
          <a
            href="../products"
            className="block p-4 border-2 border-charcoal hover:bg-charcoal hover:text-cream transition-all rounded text-center font-bold text-charcoal"
          >
            View all Products ({stats?.totalProducts || 0})
          </a>
        </div>
      </div>
    </div>
  )
}
