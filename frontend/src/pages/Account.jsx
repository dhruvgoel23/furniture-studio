import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { orderService } from '../services/orderService'

export function Account() {
  const { user, logout } = useAuth()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    orderService.listMine().then(setOrders).catch(() => {}).finally(() => setLoading(false))
  }, [])

  return (
    <main className="page narrow">
      <div className="account-head">
        <div><p className="eyebrow">Your Furniture Studio</p><h1>Hello, <em>{user?.name?.split(' ')[0]}.</em></h1></div>
        <button className="underlink" onClick={logout}>Sign out <ArrowRight size={15} /></button>
      </div>
      <div className="account-grid">
        <section className="account-panel">
          <h3>Order history</h3>
          {loading ? <p>Loading…</p> : orders.length
            ? orders.map((o) => (
              <div className="order-row" key={o.id}>
                <div>
                  <b>{o.id.slice(-8).toUpperCase()}</b>
                  <p>{o.items.map((i) => `${i.name} × ${i.quantity}`).join(', ')}</p>
                  {o.shippingAddress?.email && <p>Shipped to: {o.shippingAddress.email}</p>}
                </div>
                <div><span className="status">{o.status}</span><b>${o.total.toLocaleString()}</b></div>
              </div>
            ))
            : <p>No orders yet.</p>}
        </section>
        <section className="account-panel">
          <h3>Your account login</h3>
          <p>{user?.email}</p>
          <p style={{ marginTop: 6, fontSize: 11 }}>This is the email you're logged in with — it may be different from the shipping email you enter for each order.</p>
        </section>
      </div>
    </main>
  )
}
