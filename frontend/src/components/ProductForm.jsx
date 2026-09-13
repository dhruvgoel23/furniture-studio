import { useRef, useState } from 'react'
import { Upload } from 'lucide-react'

const blank = {
  name: '', category: 'Seating', price: 0, description: '',
  image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=85',
  stock: 0, rating: 4.5, featured: false, newArrival: false, bestseller: false
}

export function ProductForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState({ ...blank, ...initial })
  const [error, setError] = useState('')
  const [useUrlInput, setUseUrlInput] = useState(false)
  const fileRef = useRef(null)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  const pickFile = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) return setError('Please choose an image file.')
    if (file.size > 3 * 1024 * 1024) return setError('Image is too large (max 3MB).')
    setError('')
    const reader = new FileReader()
    reader.onload = () => setForm((f) => ({ ...f, image: reader.result }))
    reader.readAsDataURL(file)
  }

  const submit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || Number(form.price) <= 0 || Number(form.stock) < 0) {
      return setError('Name, positive price, and valid stock are required.')
    }
    if (!form.image) return setError('Please choose a product image.')
    onSave({ ...form, price: Number(form.price), stock: Number(form.stock), rating: Number(form.rating) })
  }

  return (
    <form className="admin-form" onSubmit={submit}>
      <div className="form-grid">
        <label>Name<input value={form.name} onChange={set('name')} /></label>
        <label>Category
          <select value={form.category} onChange={set('category')}>
            <option>Seating</option><option>Tables</option><option>Storage</option><option>Lighting</option>
          </select>
        </label>
        <label>Price<input type="number" value={form.price} onChange={set('price')} /></label>
        <label>Stock<input type="number" min="0" value={form.stock} onChange={set('stock')} /></label>
        <label>Rating<input type="number" min="0" max="5" step=".1" value={form.rating} onChange={set('rating')} /></label>
      </div>
      <label>Product image
        <div className="image-upload-row">
          <div className="image-preview">{form.image && <img src={form.image} alt="Preview" />}</div>
          <div className="image-upload-controls">
            {!useUrlInput ? (
              <>
                <input ref={fileRef} type="file" accept="image/*" onChange={pickFile} />
                <button type="button" className="file-picker-button" onClick={() => fileRef.current?.click()}>
                  <Upload size={13} /> Choose image from your device
                </button>
                <button type="button" className="toggle-url-link" onClick={() => setUseUrlInput(true)}>Paste an image URL instead</button>
              </>
            ) : (
              <>
                <input value={form.image} onChange={set('image')} placeholder="https://…" />
                <button type="button" className="toggle-url-link" onClick={() => setUseUrlInput(false)}>Upload from device instead</button>
              </>
            )}
          </div>
        </div>
      </label>
      <label>Description<textarea value={form.description} onChange={set('description')} rows="3" /></label>
      <div className="checks">
        {[['featured', 'Featured'], ['newArrival', 'New arrival'], ['bestseller', 'Bestseller']].map(([k, l]) => (
          <label key={k}><input type="checkbox" checked={form[k]} onChange={set(k)} />{l}</label>
        ))}
      </div>
      {error && <p className="form-error">{error}</p>}
      <div className="form-actions">
        <button type="button" className="button outline" onClick={onCancel}>Cancel</button>
        <button className="button dark">Save product</button>
      </div>
    </form>
  )
}
