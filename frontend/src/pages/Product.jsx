import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Check, Heart, ShoppingBag, Star } from 'lucide-react'
import { useData } from '../context/DataContext'
import { useCart } from '../context/CartContext'

export function Product() {
  const { id } = useParams()
  const { products, loading } = useData()
  const { add, wishlist, toggleWish } = useCart()
  const [added, setAdded] = useState(false)
  const timerRef = useRef(null)
  useEffect(() => () => clearTimeout(timerRef.current), [])

  if (loading) return <main className="page"><p>Loading…</p></main>
  const product = products.find((p) => p.id === id)
  if (!product) return <main className="page"><h2>Product not found.</h2></main>
  const wished = wishlist.includes(product.id)

  const handleAdd = () => {
    const ok = add(product)
    if (!ok) return
    setAdded(true)
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setAdded(false), 1500)
  }

  return (
    <main className="product-page">
      <div className="product-detail-image"><img src={product.image} alt={product.name} /></div>
      <div className="product-detail-copy">
        <p className="eyebrow">{product.category} · {product.tag || 'Furniture Studio collection'}</p>
        <h1>{product.name}</h1>
        <div className="rating"><Star size={14} fill="currentColor" /> {product.rating} <span>· 36 reviews</span></div>
        <p className="detail-price">${product.price.toLocaleString()}</p>
        <p className="detail-description">{product.description}</p>
        <div className="detail-meta">
          <span>Material <b>{product.material}</b></span>
          <span>Colour <b>{product.color}</b></span>
          <span>Stock <b>{product.stock ? `${product.stock} available` : 'Out of stock'}</b></span>
        </div>
        <div className="detail-actions">
          <button className={`button dark ${added ? 'added' : ''}`} disabled={!product.stock} onClick={handleAdd}>
            {added ? 'Added to bag' : product.stock ? 'Add to bag' : 'Out of stock'}
            {added ? <Check size={16} /> : <ShoppingBag size={16} />}
          </button>
          <button className={`icon-button ${wished ? 'active' : ''}`} onClick={() => toggleWish(product.id)} aria-label="Add to wishlist">
            <Heart size={19} fill={wished ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>
    </main>
  )
}
