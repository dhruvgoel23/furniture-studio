import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Heart, Menu, Search, ShoppingBag, Sparkles, UserRound, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

export function Header() {
  const { cart, wishlist } = useCart()
  const { user } = useAuth()
  const [open, setOpen] = useState(false)
  const [bump, setBump] = useState(false)
  const prevCount = useRef(cart.length)

  useEffect(() => {
    let t
    if (cart.length > prevCount.current) {
      setBump(true)
      t = setTimeout(() => setBump(false), 400)
    }
    prevCount.current = cart.length
    return () => clearTimeout(t)
  }, [cart.length])

  return (
    <header className="site-header">
      <div className="promo">Free delivery on orders over $500 <span>·</span> Designed for living well</div>
      <div className="nav-wrap">
        <Link to="/" className="brand">furniture studio<span>.</span></Link>
        <nav className={open ? 'nav-links open' : 'nav-links'}>
          <NavLink to="/shop" onClick={() => setOpen(false)}>Shop</NavLink>
          <NavLink to="/shop?category=Seating" onClick={() => setOpen(false)}>Seating</NavLink>
          <NavLink to="/shop?category=Lighting" onClick={() => setOpen(false)}>Lighting</NavLink>
          <NavLink to="/advisor" onClick={() => setOpen(false)}>AI advisor <Sparkles size={13} /></NavLink>
        </nav>
        <div className="nav-actions">
          <Link to="/search" aria-label="Search"><Search size={19} /></Link>
          <Link to={user ? '/account' : '/login'} aria-label="Account"><UserRound size={19} /></Link>
          <Link to="/wishlist" className="count-link" aria-label="Wishlist"><Heart size={19} /><small>{wishlist.length}</small></Link>
          <Link to="/cart" className={`count-link ${bump ? 'bump' : ''}`} aria-label="Cart"><ShoppingBag size={19} /><small>{cart.length}</small></Link>
          <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
    </header>
  )
}