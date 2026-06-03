import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { createProduct, updateProduct, getProduct, uploadImage } from './adminApi'

export default function ProductFormPage() {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEdit = !!id

  const [form, setForm] = useState({
    title: '',
    artist: 'The Freedom Art Collective',
    price: '',
    image_url: '',
    room_mockup_url: '',
    technique: '',
    dimensions: '',
    width: '',
    height: '',
    year: new Date().getFullYear(),
    description: '',
    materials: '',
    care_instructions: '',
    paypal_product_id: ''
  })

  const [uploading, setUploading] = useState(false)
  const [uploadingRoom, setUploadingRoom] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    if (isEdit) {
      loadProduct()
    }
  }, [id])

  const loadProduct = async () => {
    try {
      const product = await getProduct(id)
      setForm({
        ...product,
        materials: Array.isArray(product.materials) ? product.materials.join(', ') : product.materials
      })
    } catch (err) {
      setError('Error loading product: ' + err.message)
    }
  }

  const handleImageUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    setUploading(true)
    try {
      const result = await uploadImage(file)
      setForm({ ...form, image_url: result.url })
      setSuccess('Image uploaded successfully')
      setTimeout(() => setSuccess(''), 3000)
    } catch (err) {
      setError('Error uploading image: ' + err.message)
    } finally {
      setUploading(false)
    }
  }

  const handleRoomMockupUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    setUploadingRoom(true)
    try {
      const result = await uploadImage(file)
      setForm({ ...form, room_mockup_url: result.url })
      setSuccess('Room mockup uploaded successfully')
      setTimeout(() => setSuccess(''), 3000)
    } catch (err) {
      setError('Error uploading room mockup: ' + err.message)
    } finally {
      setUploadingRoom(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSaving(true)

    try {
      const submissionData = {
        ...form,
        materials: form.materials.split(',').map(m => m.trim())
      }

      if (isEdit) {
        await updateProduct(id, submissionData)
        setSuccess('Product updated successfully')
      } else {
        await createProduct(submissionData)
        setSuccess('Product created successfully')
      }

      setTimeout(() => navigate('..'), 1500)
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <h2 className="text-3xl font-serif font-bold text-charcoal mb-8">
        {isEdit ? 'Edit Product' : 'New Product'}
      </h2>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-8 max-w-2xl">
        {/* Imagen del Producto */}
        <div className="mb-6">
          <label className="block text-sm font-bold text-charcoal mb-2">Product Image</label>
          {form.image_url && (
            <div className="mb-4">
              <img src={form.image_url} alt="preview" className="w-48 h-48 object-cover rounded" />
            </div>
          )}
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            disabled={uploading}
            className="w-full px-4 py-2 border border-gray-300 rounded"
          />
          {uploading && <p className="text-sm text-gray-600 mt-2">Uploading...</p>}
          <p className="text-xs text-gray-500 mt-1">Current URL: {form.image_url}</p>
        </div>

        {/* Room Mockup Image */}
        <div className="mb-6">
          <label className="block text-sm font-bold text-charcoal mb-2">Room Mockup (optional)</label>
          <p className="text-xs text-gray-600 mb-2">Shows the artwork in a room context</p>
          {form.room_mockup_url && (
            <div className="mb-4">
              <img src={form.room_mockup_url} alt="room preview" className="w-48 h-40 object-cover rounded" />
            </div>
          )}
          <input
            type="file"
            accept="image/*"
            onChange={handleRoomMockupUpload}
            disabled={uploadingRoom}
            className="w-full px-4 py-2 border border-gray-300 rounded"
          />
          {uploadingRoom && <p className="text-sm text-gray-600 mt-2">Uploading...</p>}
          {form.room_mockup_url && <p className="text-xs text-gray-500 mt-1">Current URL: {form.room_mockup_url}</p>}
        </div>

        {/* Título */}
        <div className="mb-4">
          <label className="block text-sm font-bold text-charcoal mb-2">Title *</label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-gold"
          />
        </div>

        {/* Artist */}
        <div className="mb-4">
          <label className="block text-sm font-bold text-charcoal mb-2">Artist</label>
          <input
            type="text"
            value={form.artist}
            onChange={(e) => setForm({ ...form, artist: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-gold"
          />
        </div>

        {/* Price */}
        <div className="mb-4">
          <label className="block text-sm font-bold text-charcoal mb-2">Price ($) *</label>
          <input
            type="number"
            required
            step="0.01"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: parseFloat(e.target.value) })}
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-gold"
          />
        </div>

        {/* Technique */}
        <div className="mb-4">
          <label className="block text-sm font-bold text-charcoal mb-2">Technique</label>
          <input
            type="text"
            value={form.technique}
            onChange={(e) => setForm({ ...form, technique: e.target.value })}
            placeholder="Ej: Mixed Media on Canvas"
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-gold"
          />
        </div>

        {/* Dimensions */}
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-sm font-bold text-charcoal mb-2">Dimensions (text)</label>
            <input
              type="text"
              value={form.dimensions}
              onChange={(e) => setForm({ ...form, dimensions: e.target.value })}
              placeholder='Ej: 36" x 48"'
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-gold"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-charcoal mb-2">Width (inches)</label>
            <input
              type="number"
              value={form.width}
              onChange={(e) => setForm({ ...form, width: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-gold"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-charcoal mb-2">Height (inches)</label>
            <input
              type="number"
              value={form.height}
              onChange={(e) => setForm({ ...form, height: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-gold"
            />
          </div>
        </div>

        {/* Year */}
        <div className="mb-4">
          <label className="block text-sm font-bold text-charcoal mb-2">Year</label>
          <input
            type="number"
            value={form.year}
            onChange={(e) => setForm({ ...form, year: parseInt(e.target.value) })}
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-gold"
          />
        </div>

        {/* Description */}
        <div className="mb-4">
          <label className="block text-sm font-bold text-charcoal mb-2">Description</label>
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            rows="4"
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-gold"
          />
        </div>

        {/* Materials */}
        <div className="mb-4">
          <label className="block text-sm font-bold text-charcoal mb-2">Materials (comma separated)</label>
          <input
            type="text"
            value={form.materials}
            onChange={(e) => setForm({ ...form, materials: e.target.value })}
            placeholder="Canvas, Acrylic, Gold Leaf"
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-gold"
          />
        </div>

        {/* Care */}
        <div className="mb-4">
          <label className="block text-sm font-bold text-charcoal mb-2">Care Instructions</label>
          <textarea
            value={form.care_instructions}
            onChange={(e) => setForm({ ...form, care_instructions: e.target.value })}
            rows="3"
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-gold"
          />
        </div>

        {/* PayPal Product ID (nuevo campo) */}
        <div className="mb-6">
          <label className="block text-sm font-bold text-charcoal mb-2">PayPal Product ID</label>
          <input
            type="text"
            value={form.paypal_product_id}
            onChange={(e) => setForm({ ...form, paypal_product_id: e.target.value })}
            placeholder="Ej: PROD-ABC123XYZ"
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-gold"
          />
          <p className="text-xs text-gray-500 mt-1">ID del producto en PayPal (generado desde tu cuenta PayPal)</p>
        </div>

        {/* Buttons */}
        <div className="flex gap-4">
          <button
            type="submit"
            disabled={saving}
            className="flex-1 px-4 py-2 bg-charcoal text-cream font-bold rounded hover:bg-gold hover:text-charcoal transition-all disabled:opacity-50"
          >
            {saving ? 'Saving...' : isEdit ? 'Update Product' : 'Create Product'}
          </button>
          <button
            type="button"
            onClick={() => navigate('..')}
            className="px-4 py-2 border-2 border-gray-300 text-charcoal font-bold rounded hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}
