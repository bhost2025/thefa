import { useState, useEffect } from 'react'
import { getMessages, markMessageAsRead, deleteMessage } from './adminApi'

export default function MessagesPage() {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchMessages()
  }, [])

  const fetchMessages = async () => {
    try {
      const data = await getMessages()
      setMessages(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (confirm('Delete this message?')) {
      try {
        await deleteMessage(id)
        setMessages(messages.filter(m => m.id !== id))
      } catch (err) {
        alert('Error: ' + err.message)
      }
    }
  }

  const handleMarkRead = async (id) => {
    try {
      await markMessageAsRead(id)
      setMessages(messages.map(m => m.id === id ? { ...m, is_read: 1 } : m))
    } catch (err) {
      alert('Error: ' + err.message)
    }
  }

  if (loading) {
    return <div className="text-center py-12">Loading messages...</div>
  }

  return (
    <div>
      <h2 className="text-3xl font-serif font-bold text-charcoal mb-8">Contact Messages</h2>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {messages.length === 0 ? (
        <div className="text-center py-12 text-gray-600">No messages</div>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`p-4 rounded-lg border-l-4 ${
              msg.is_read ? 'bg-gray-50 border-gray-300' : 'bg-blue-50 border-blue-600'
            }`}>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-charcoal">{msg.name}</h3>
                  <p className="text-sm text-gray-600">{msg.email}</p>
                </div>
                <span className="text-xs text-gray-500">{new Date(msg.created_at).toLocaleDateString()}</span>
              </div>

              <p className="font-semibold text-charcoal mb-2">{msg.subject}</p>
              <p className="text-gray-700 mb-4">{msg.message}</p>

              <div className="flex gap-2">
                {!msg.is_read && (
                  <button
                    onClick={() => handleMarkRead(msg.id)}
                    className="text-sm px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
                  >
                    Mark as Read
                  </button>
                )}
                <button
                  onClick={() => handleDelete(msg.id)}
                  className="text-sm px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="text-gray-600 text-sm mt-6">Total: {messages.length} messages</p>
    </div>
  )
}
