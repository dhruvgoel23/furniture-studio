import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, X } from 'lucide-react'
import { useData } from '../../context/DataContext'
import { useAuth } from '../../context/AuthContext'
import { productService } from '../../services/productService'
import { orderService } from '../../services/orderService'
import { ProductForm } from '../../components/ProductForm'

const initials = (user) => {
  if (!user) return '?'
  const emailInitial = user.email?.trim()?.[0]?.toUpperCase() || ''
  const nameParts = (user.name || '').trim().split(/\s+/).filter(Boolean)
  const secondInitial = (nameParts[1] || nameParts[0]?.[1] || '')[0]?.toUpperCase() || ''
  return (emailInitial + secondInitial) || emailInitial || '?'
}

export function AdminDashboard() {
  const { products, refresh } = useData()
  const { user } = useAuth()
  const [tab, setTab] = useState('Overview')
  const [orders, setOrders] = useState([])
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [notice, setNotice] = useState('')
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [zoomImage, setZoomImage] = useState(null)

  const loadOrders = () => orderService.listAll().then(setOrders).catch(() => {})
  useEffect(() => { loadOrders() }, [])

  const saveProduct = async (data) => {
    const wasEditing = Boolean(editing)
    if (wasEditing) await productService.update(editing.id, data)
    else await productService.create(data)
    await refresh()
    setEditing(null); setShowForm(false)
    setNotice(wasEditing ? 'Product updated.' : 'Product added.')
  }
  const remove = async () => {
    if (!deleteTarget) return
    await productService.remove(deleteTarget.id)
    await refresh()
    setDeleteTarget(null)
    setNotice('Product deleted.')
  }
  const status = (o, s) => orderService.updateStatus(o.id, s).then(loadOrders)

  const filtered = products.filter((p) => (category === 'All' || p.category === category) && p.name.toLowerCase().includes(query.toLowerCase()))
  const revenue = orders.reduce((s, o) => s + o.total, 0)
  const low = products.filter((p) => p.stock < 5).length
  const sold = orders.reduce((s, o) => s + o.items.reduce((n, i) => n + i.quantity, 0), 0)

  return (
    <main className="admin-page">
      <aside className="admin-nav">
        <div className="brand">furniture studio<span>.</span></div>
        <p className="eyebrow">Studio admin</p>
        {['Overview', 'Products', 'Orders'].map((x) => (
          <button className={tab === x ? 'selected' : ''} onClick={() => setTab(x)} key={x}>{x}</button>
        ))}
        <Link to="/">← Back to store</Link>
      </aside>
      <section className="admin-content">
        <div className="admin-top"><div><p className="eyebrow">Studio control centre</p><h1>{tab}</h1></div><div className="admin-avatar" title={user?.email}>{initials(user)}</div></div>
        {notice && <div className="notice">{notice}<button onClick={() => setNotice('')}><X size={14} /></button></div>}
        {zoomImage && (
          <div className="modal-backdrop" role="presentation" onClick={() => setZoomImage(null)}>
            <div className="image-zoom-modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
              <img src={zoomImage.image} alt={zoomImage.name} />
              <h2>{zoomImage.name}</h2>
              <p>{zoomImage.category}</p>
              <button className="button outline" onClick={() => setZoomImage(null)}>Close</button>
            </div>
          </div>
        )}
        {deleteTarget && (
          <div className="modal-backdrop" role="presentation" onClick={() => setDeleteTarget(null)}>
            <div className="confirm-modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
              <h2>Delete Product?</h2>
              <p>Are you sure you want to delete <strong>{deleteTarget.name}</strong>? This action cannot be undone.</p>
              <div className="confirm-actions">
                <button className="button outline" onClick={() => setDeleteTarget(null)}>Cancel</button>
                <button className="button dark" onClick={remove}>Delete</button>
              </div>
            </div>
          </div>
        )}
        {tab === 'Overview' && (
          <>
            <div className="metric-grid">
              <div><span>Total revenue</span><b>${revenue.toLocaleString()}</b><small>All recorded orders</small></div>
              <div><span>Total orders</span><b>{orders.length}</b><small>Across all customers</small></div>
              <div><span>Products sold</span><b>{sold}</b><small>Units ordered</small></div>
              <div><span>Total products</span><b>{products.length}</b><small>In catalogue</small></div>
              <div><span>Low stock</span><b>{low}</b><small>Needs attention</small></div>
            </div>
            <div className="admin-card">
              <div className="section-head"><h3>Recent orders</h3><button className="underlink" onClick={() => setTab('Orders')}>View all</button></div>
              {orders.slice(0, 5).map((o) => (
                <div className="admin-order" key={o.id}><span>{o.id.slice(-8).toUpperCase()}</span><span>{o.shippingAddress?.name || 'Customer'}</span><span>{o.status}</span><b>${o.total.toLocaleString()}</b></div>
              ))}
            </div>
          </>
        )}
        {tab === 'Products' && (
          <div className="admin-card">
            <div className="section-head"><h3>Catalogue · {products.length} products</h3><button className="button dark" onClick={() => { setEditing(null); setShowForm(true) }}><Plus size={15} /> Add product</button></div>
            {showForm && <ProductForm initial={editing} onSave={saveProduct} onCancel={() => { setShowForm(false); setEditing(null) }} />}
            <div className="admin-tools">
              <input placeholder="Search products" value={query} onChange={(e) => setQuery(e.target.value)} />
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option>All</option><option>Seating</option><option>Tables</option><option>Storage</option><option>Lighting</option>
              </select>
            </div>
            {filtered.length ? filtered.map((p) => (
              <div className="admin-order product-row" key={p.id}>
                <img src={p.image} alt={p.name} onClick={() => setZoomImage(p)} title="Click to preview" />
                <span><b>{p.name}</b><small>{p.category} · {p.stock} in stock</small></span>
                <span className={p.stock < 5 ? 'low-stock' : ''}>{p.stock < 5 ? 'Low stock' : 'In stock'}</span>
                <b>${p.price.toLocaleString()}</b>
                <div className="row-actions">
                  <button onClick={() => { setEditing(p); setShowForm(true) }}>Edit</button>
                  <button onClick={() => setDeleteTarget(p)}>Delete</button>
                </div>
              </div>
            )) : <div className="empty"><h2>No products found.</h2></div>}
          </div>
        )}
        {tab === 'Orders' && (
  <div className="admin-card">
    <div className="section-head"><h3>All orders · {orders.length}</h3></div>
    {orders.map((o) => (
      <div className="admin-order order-admin-row" key={o.id}>
        <span><b>{o.id.slice(-8).toUpperCase()}</b><small>{o.shippingAddress?.name || 'Customer'} · {o.shippingAddress?.email || ''}</small></span>
        <span>{o.items.map((i) => `${i.name} ×${i.quantity}`).join(', ')}</span>
        <span>{o.paymentMethod} · <b className={o.paymentStatus === 'Paid' ? 'status-paid' : 'status-unpaid'}>{o.paymentStatus}</b></span>   {/* ← YE NAYI LINE ADD KARO */}
        <b>${o.total.toLocaleString()}</b>
        <select value={o.status} onChange={(e) => status(o, e.target.value)}>
          <option>Pending</option><option>Confirmed</option><option>Shipped</option><option>Delivered</option><option>Cancelled</option>
        </select>
      </div>
    ))}
  </div>
)}
      </section>
    </main>
  )
}
