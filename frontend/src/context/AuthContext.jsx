import { createContext, useContext, useState } from 'react'
import { authService } from '../services/authService'

const AuthContext = createContext(null)
export const useAuth = () => useContext(AuthContext)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(authService.current())
  const [error, setError] = useState('')

  const login = async (email, password) => {
  setError('')
  try { const u = await authService.login(email, password); setUser(u); return u }
  catch (err) { setError(err.message); return null }
}
const register = async (name, email, password) => {
  setError('')
  try { const u = await authService.register(name, email, password); setUser(u); return u }
  catch (err) { setError(err.message); return null }
}



  const logout = async () => { await authService.logout(); setUser(null) }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, error, setError }}>
      {children}
    </AuthContext.Provider>
  )
}
