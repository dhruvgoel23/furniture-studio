import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Loader2 } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { orderService } from '../services/orderService'

export function Checkout() {
  const { cart, total, clear, removePurchased } = useCart()
  const { user } = useAuth()
  const [form, setForm] = useState({ email: user?.email || '', name: user?.name || '', address: '', city: '', postcode: '' })
  const [paymentMethod, setPaymentMethod] = useState('COD')
  const [card, setCard] = useState({ number: '', expiry: '', cvv: '' })
  const [review, setReview] = useState(false)
  const [done, setDone] = useState(false)
  const [order, setOrder] = useState(null)
  const [error, setError] = useState('')
  const [placing, setPlacing] = useState(false)
  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value })
  const updateCard = (key) => (e) => setCard({ ...card, [key]: e.target.value })

  const submitContact = (e) => {
    e.preventDefault()
    if (!form.email || !form.name || !form.address) return setError('Please complete your contact and shipping details.')
    setError('')
    setReview(true)
  }

  const validCard = () =>
    /^\d{16}$/.test(card.number.replace(/\s/g, '')) &&
    /^\d{2}\/\d{2}$/.test(card.expiry) &&
    /^\d{3}$/.test(card.cvv)

  const place = async () => {
    if (paymentMethod === 'Card' && !validCard()) {
      return setError('Enter a valid 16-digit card number, MM/YY expiry, and 3-digit CVV (demo values are fine).')
    }
    setError('')
    setPlacing(true)
    try {
      if (paymentMethod === 'Card') {
        await new Promise((r) => setTimeout(r, 1500)) // simulate the payment gateway
      }
      const o = await orderService.create(cart, total, form, paymentMethod)
      setOrder(o)
      clear()
      removePurchased(cart.map((x) => x.id))
      setDone(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setPlacing(false)
    }
  }

  if (done) return (
    <main className="success">
      <Check size={30} /><p className="eyebrow">Order confirmed</p>
      <h1>Thank you for<br /><em>choosing slowly.</em></h1>
      <p>Your order {order?.id?.slice(-8).toUpperCase()} is being prepared with care.</p>
      <Link to="/account" className="button dark">View your orders <ArrowRight size={16} /></Link>
    </main>
  )
  if (!cart.length) return <main className="empty page"><h2>Your bag is empty.</h2><Link to="/shop" className="button outline">Continue shopping</Link></main>

  return (
    <main className="checkout">
      <div className="checkout-form">
        {!review ? (
          <form onSubmit={submitContact}>
            <p className="eyebrow">Almost there</p><h1>Checkout</h1>
            <input required value={form.email} onChange={update('email')} placeholder="Email address" type="email" />
            <input required value={form.name} onChange={update('name')} placeholder="Full name" />
            <input required value={form.address} onChange={update('address')} placeholder="Address" />
            <div className="two-inputs">
              <input value={form.city} onChange={update('city')} placeholder="City" />
              <input value={form.postcode} onChange={update('postcode')} placeholder="Postcode" />
            </div>
            <h3>Payment method</h3>
            <div className="checks">
              <label><input type="radio" name="payment" checked={paymentMethod === 'COD'} onChange={() => setPaymentMethod('COD')} /> Cash on delivery</label>
              <label><input type="radio" name="payment" checked={paymentMethod === 'Card'} onChange={() => setPaymentMethod('Card')} /> Card </label>
            </div>
            {paymentMethod === 'Card' && (
              <div className="card-fields">
                <input value={card.number} onChange={updateCard('number')} placeholder="Card number (e.g. 4242 4242 4242 4242)" maxLength={19} />
                <div className="two-inputs">
                  <input value={card.expiry} onChange={updateCard('expiry')} placeholder="MM/YY" maxLength={5} />
                  <input value={card.cvv} onChange={updateCard('cvv')} placeholder="CVV" maxLength={3} />
                </div>
                <small>Demo only — no real payment is processed. Any 16-digit number works.</small>
              </div>
            )}
            <button className="button dark full" type="submit">Review order <ArrowRight size={16} /></button>
            {error && <p className="form-error">{error}</p>}
          </form>
        ) : (
          <div>
            <p className="eyebrow">Review your details</p><h1>Order summary</h1>
            <p>{form.name} · {form.email}</p>
            <p>{form.address}, {form.city} {form.postcode}</p>
            <p>Payment: <b>{paymentMethod === 'Card' ? `Card ending ${card.number.slice(-4) || '····'}` : 'Cash on delivery'}</b></p>
            <button className="button outline" onClick={() => setReview(false)}>Edit details</button>
            <button className="button dark full" onClick={place} disabled={placing}>
              {placing
                ? <><Loader2 size={16} className="spin" /> {paymentMethod === 'Card' ? 'Processing payment…' : 'Placing order…'}</>
                : <>Place order · ${total.toLocaleString()} <Check size={16} /></>}
            </button>
            {error && <p className="form-error">{error}</p>}
          </div>
        )}
      </div>
      <aside className="summary">
        <h3>Your order</h3>
        {cart.map((i) => (
          <div className="mini-item" key={i.id}><img src={i.image} alt="" /><span>{i.name} <small>× {i.quantity}</small></span><b>${(i.price * i.quantity).toLocaleString()}</b></div>
        ))}
        <hr />
        <div className="total"><span>Total</span><b>${total.toLocaleString()}</b></div>
      </aside>
    </main>
  )
}