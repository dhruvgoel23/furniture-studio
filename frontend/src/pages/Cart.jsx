import { Link } from 'react-router-dom'
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { useCart } from '../context/CartContext'

export function Cart() {
  const { cart, change, clear, total } = useCart()
  return (
    <main className="page narrow">
      <div className="page-title left"><p className="eyebrow">Your selection</p><h1>Your bag <em>({cart.length})</em></h1></div>
      {cart.length ? (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div>
                  <Link to={`/product/${item.id}`}>{item.name}</Link>
                  <p>{item.material}</p>
                  <div className="quantity">
                    <button onClick={() => change(item.id, -1)}><Minus size={13} /></button>
                    <span>{item.quantity}</span>
                    <button onClick={() => change(item.id, 1)}><Plus size={13} /></button>
                  </div>
                </div>
                <strong>${(item.price * item.quantity).toLocaleString()}</strong>
                <button className="remove" onClick={() => change(item.id, -item.quantity)} aria-label="Remove item"><Trash2 size={16} /></button>
              </div>
            ))}
            <button className="underlink" onClick={clear}>Clear bag</button>
          </div>
          <aside className="summary">
            <h3>Order summary</h3>
            <div><span>Subtotal</span><b>${total.toLocaleString()}</b></div>
            <div><span>Delivery</span><b>Free</b></div>
            <hr />
            <div className="total"><span>Total</span><b>${total.toLocaleString()}</b></div>
            <Link to="/checkout" className="button dark full">Continue to checkout <ArrowRight size={16} /></Link>
          </aside>
        </div>
      ) : (
        <div className="empty"><ShoppingBag size={32} /><h2>Your bag is waiting.</h2><Link to="/shop" className="button outline">Explore furniture</Link></div>
      )}
    </main>
  )
}
