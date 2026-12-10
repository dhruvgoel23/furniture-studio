import { Link } from 'react-router-dom'
import { ArrowRight, Leaf } from 'lucide-react'
import { useData } from '../context/DataContext'
import { ProductCard } from '../components/ProductCard'

export function Home() {
  const { products, loading, loadError } = useData()
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">The new essentials · 2024</p>
          <h1>Make room<br /><em>for living.</em></h1>
          <p className="hero-text">Furniture with a point of view. Quietly considered, made to last, and ready for whatever life brings.</p>
          <Link className="button dark" to="/shop">Explore the collection <ArrowRight size={16} /></Link>
        </div>
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=90" alt="Warm modern living room with Furniture Studio furniture" />
          <span className="image-note">A softer way to live <ArrowRight size={14} /></span>
        </div>
      </section>
      <section className="intro">
        <p className="eyebrow">A considered collection</p>
        <h2>Objects that make<br /><em>everyday</em> feel special.</h2>
        <p>We believe your home should feel like a reflection of you — not a showroom. Our pieces are made to be lived with, loved, and passed on.</p>
      </section>
      <section className="collection">
        <div className="section-head">
          <div><p className="eyebrow">Made for the moment</p><h2>New arrivals</h2></div>
          <Link className="underlink" to="/shop">View all <ArrowRight size={15} /></Link>
        </div>
        {loading && <p>Loading products…</p>}
        {loadError && <p className="form-error">Couldn't reach the server: {loadError}</p>}
        <div className="product-grid">{products.slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </section>
      <section className="split-feature">
        <div><img src="https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=1000&q=85" alt="Furniture Studio materials and home detail" /></div>
        <div className="feature-copy">
          <Leaf size={22} />
          <p className="eyebrow">Material matters</p>
          <h2>Good things<br /><em>take time.</em></h2>
          <p>From FSC-certified oak to hand-finished linen, we choose materials that age gracefully and feel better with every use.</p>
          <Link className="underlink" to="/shop">Our materials <ArrowRight size={15} /></Link>
        </div>
      </section>
    </main>
  )
}
