import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Heart, Plus } from 'lucide-react'
import { useCart } from '../context/CartContext'

export function ProductCard({ product }) {
  const { add, wishlist, toggleWish } = useCart()
  const wished = wishlist.includes(product.id)
  const [added, setAdded] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => () => clearTimeout(timerRef.current), [])

  const handleAdd = () => {
    const ok = add(product)
    if (!ok) return
    setAdded(true)
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setAdded(false), 1500)
  }

  return (
    <article className="product-card">
      <div className="product-image">
        <Link to={`/product/${product.id}`}><img src={product.image} alt={product.name} /></Link>
        <button className={`wish ${wished ? 'active' : ''}`} onClick={() => toggleWish(product.id)} aria-label="Toggle wishlist">
          <Heart size={17} fill={wished ? 'currentColor' : 'none'} />
        </button>
        {product.tag && <span className="tag">{product.tag}</span>}
      </div>
      <div className="product-info">
        <div><Link to={`/product/${product.id}`} className="product-name">{product.name}</Link><p>{product.material}</p></div>
        <strong>${product.price.toLocaleString()}</strong>
      </div>
      <button className={`text-button ${added ? 'added' : ''}`} disabled={!product.stock} onClick={handleAdd}>
        {added ? 'Added to bag' : product.stock ? 'Add to bag' : 'Out of stock'}
        {added ? <Check size={14} /> : <Plus size={14} />}
      </button>
    </article>
  )
}
