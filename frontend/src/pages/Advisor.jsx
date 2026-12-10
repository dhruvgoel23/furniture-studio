import { useState } from 'react'
import { Bot, Sparkles } from 'lucide-react'
import { useData } from '../context/DataContext'
import { advisorService } from '../services/advisorService'
import { ProductCard } from '../components/ProductCard'

export function Advisor() {
  const { products } = useData()
  const [mood, setMood] = useState('quiet')
  const [results, setResults] = useState([])

  return (
    <main className="advisor-page">
      <div className="advisor-intro">
        <Bot size={28} />
        <p className="eyebrow">Furniture Studio AI advisor</p>
        <h1>A room that feels<br /><em>like you.</em></h1>
        <p>Tell us a little about the mood you want to create.</p>
        <div className="mood-options">
          {[['quiet', 'Quiet & considered'], ['social', 'Warm & social'], ['grounded', 'Natural & grounded']].map(([id, label]) => (
            <button className={mood === id ? 'selected' : ''} onClick={() => setMood(id)} key={id}>{label}</button>
          ))}
        </div>
        <button className="button dark" onClick={() => advisorService.recommend(mood, products).then(setResults)}>
          Find my pieces <Sparkles size={16} />
        </button>
      </div>
      {results.length > 0 && (
        <div className="advisor-results">
          <p className="eyebrow">Your considered edit</p>
          <h2>Pieces for a {mood} home.</h2>
          <div className="product-grid">{results.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        </div>
      )}
    </main>
  )
}
