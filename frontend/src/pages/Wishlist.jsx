import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useData } from '../context/DataContext'
import { ProductCard } from '../components/ProductCard'

export function Wishlist() {
  const { wishlist } = useCart()
  const { products } = useData()
  const saved = products.filter((p) => wishlist.includes(p.id))
  return (
    <main className="page">
      <div className="page-title left"><p className="eyebrow">Saved for later</p><h1>Your <em>wishlist.</em></h1></div>
      {saved.length
        ? <div className="product-grid">{saved.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        : <div className="empty"><Heart size={32} /><h2>Nothing saved yet.</h2><Link to="/shop" className="button outline">Browse the collection</Link></div>}
    </main>
  )
}
