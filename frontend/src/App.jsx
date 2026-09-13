import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { DataProvider } from './context/DataContext'
import { CartProvider } from './context/CartContext'
import { Layout } from './components/Layout'
import { ProtectedRoute } from './components/ProtectedRoute'
import { Home } from './pages/Home'
import { Shop, SearchPage } from './pages/Shop'
import { Product } from './pages/Product'
import { Cart } from './pages/Cart'
import { Wishlist } from './pages/Wishlist'
import { Login } from './pages/Login'
import { Account } from './pages/Account'
import { Checkout } from './pages/Checkout'
import { Advisor } from './pages/Advisor'
import { AdminDashboard } from './pages/admin/AdminDashboard'

export default function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <CartProvider>
          <Routes>
            <Route path="/" element={<Layout><Home /></Layout>} />
            <Route path="/shop" element={<Layout><Shop /></Layout>} />
            <Route path="/search" element={<Layout><SearchPage /></Layout>} />
            <Route path="/product/:id" element={<Layout><Product /></Layout>} />
            <Route path="/cart" element={<Layout><Cart /></Layout>} />
            <Route path="/login" element={<Layout><Login /></Layout>} />
            <Route path="/account" element={<Layout><ProtectedRoute><Account /></ProtectedRoute></Layout>} />
            <Route path="/wishlist" element={<Layout><Wishlist /></Layout>} />
            <Route path="/advisor" element={<Layout><Advisor /></Layout>} />
            <Route path="/checkout" element={<Layout><ProtectedRoute><Checkout /></ProtectedRoute></Layout>} />
            <Route path="/admin" element={<ProtectedRoute admin><AdminDashboard /></ProtectedRoute>} />
          </Routes>
        </CartProvider>
      </DataProvider>
    </AuthProvider>
  )
}
