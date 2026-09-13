import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { useData } from '../context/DataContext'
import { ProductCard } from '../components/ProductCard'

export function Shop() {
  const { products, loading } = useData()
  const [params, setParams] = useSearchParams()
  const category = params.get('category') || 'All'
  const query = params.get('q') || ''
  const [sort, setSort] = useState('featured')

  let visible = products.filter((p) => (category === 'All' || p.category === category) && p.name.toLowerCase().includes(query.toLowerCase()))
  if (sort === 'low') visible = [...visible].sort((a, b) => a.price - b.price)
  if (sort === 'high') visible = [...visible].sort((a, b) => b.price - a.price)

  return (
    <main className="page">
      <div className="page-title">
        <p className="eyebrow">The collection</p>
        <h1>Furniture for <em>living well.</em></h1>
        <p>Simple forms, honest materials, and a little room for personality.</p>
      </div>
      <div className="shop-toolbar">
        <div className="filters">
          {['All', 'Seating', 'Tables', 'Storage', 'Lighting'].map((x) => (
            <button className={category === x ? 'selected' : ''} key={x} onClick={() => setParams(x === 'All' ? {} : { category: x })}>{x}</button>
          ))}
        </div>
        <label>Sort
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="featured">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
          <ChevronDown size={14} />
        </label>
      </div>
      {loading ? <p>Loading products…</p> : <div className="product-grid shop-grid">{visible.map((p) => <ProductCard key={p.id} product={p} />)}</div>}
    </main>
  )
}

export function SearchPage() {
  const [params] = useSearchParams()
  return <Shop key={params.get('q')} />
}
