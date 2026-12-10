import { createContext, useContext, useEffect, useState } from 'react'
import { wishlistService } from '../services/wishlistService'
import { useAuth } from './AuthContext'

const CartContext = createContext(null)
export const useCart = () => useContext(CartContext)

export function CartProvider({ children }) {
  const { user } = useAuth()
  const cartKey = user ? `furniture-studio-cart-${user.id || user._id}` : 'furniture-studio-cart-guest'

  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem(cartKey) || '[]'))
  const [wishlist, setWishlist] = useState([])

 useEffect(() => {
  if (user) {
    const guestCart = JSON.parse(localStorage.getItem('furniture-studio-cart-guest') || '[]')
    const userCart = JSON.parse(localStorage.getItem(cartKey) || '[]')

    if (guestCart.length) {
      const merged = [...userCart]
      guestCart.forEach((item) => {
        const idx = merged.findIndex((x) => x.id === item.id)
        if (idx >= 0) {
          const maxQty = item.stock || 99
          merged[idx] = { ...merged[idx], quantity: Math.min(merged[idx].quantity + item.quantity, maxQty) }
        } else {
          merged.push(item)
        }
      })
      localStorage.setItem(cartKey, JSON.stringify(merged))
      localStorage.removeItem('furniture-studio-cart-guest')
      setCart(merged)
    } else {
      setCart(userCart)
    }
  } else {
    setCart(JSON.parse(localStorage.getItem(cartKey) || '[]'))
  }
}, [cartKey])


  useEffect(() => localStorage.setItem(cartKey, JSON.stringify(cart)), [cart, cartKey])

 
  useEffect(() => {
    if (user) {
      wishlistService.get().then(setWishlist).catch(() => setWishlist([]))
    } else {
      setWishlist([])
    }
  }, [user])

  const add = (product) => {
    if (!product.stock) return false
    setCart((c) => {
      const found = c.find((x) => x.id === product.id)
      if (found && found.quantity >= product.stock) return c
      return found
        ? c.map((x) => x.id === product.id ? { ...x, quantity: x.quantity + 1 } : x)
        : [...c, { ...product, quantity: 1 }]
    })
    return true
  }
  const change = (id, delta) => setCart((c) => c
    .map((x) => x.id === id ? { ...x, quantity: Math.max(0, Math.min(x.stock || 99, x.quantity + delta)) } : x)
    .filter((x) => x.quantity > 0))
  const clear = () => setCart([])

  const toggleWish = async (id) => {
    const next = await wishlistService.toggle(id)
    setWishlist(next)
  }
  const removePurchased = async (ids) => {
    const next = await wishlistService.remove(ids)
    setWishlist(next)
  }

  const total = cart.reduce((sum, x) => sum + x.price * x.quantity, 0)
  const count = cart.reduce((sum, x) => sum + x.quantity, 0)

  return (
    <CartContext.Provider value={{ cart, add, change, clear, total, count, wishlist, toggleWish, removePurchased }}>
      {children}
    </CartContext.Provider>
  )
}