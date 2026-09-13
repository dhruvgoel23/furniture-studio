import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Login } from '../pages/Login'

export function ProtectedRoute({ children, admin = false }) {
  const { user } = useAuth()
  if (!user) return <Login />
  if (admin && user.role !== 'admin') {
    return (
      <main className="empty page">
        <h2>Studio access only.</h2>
        <Link to="/" className="button outline">Return to store</Link>
      </main>
    )
  }
  return children
}
