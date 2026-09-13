import { apiFetch, setAccessToken } from './api'

export const authService = {
  register: async (name, email, password) => {
    const data = await apiFetch('/auth/register', { method: 'POST', body: JSON.stringify({ name, email, password }) })
    setAccessToken(data.accessToken)
    localStorage.setItem('user', JSON.stringify(data.user))
    return data.user
  },
  login: async (email, password) => {
    const data = await apiFetch('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) })
    setAccessToken(data.accessToken)
    localStorage.setItem('user', JSON.stringify(data.user))
    return data.user
  },
  logout: async () => {
    try { await apiFetch('/auth/logout', { method: 'POST' }) } catch {}
    setAccessToken(null)
    localStorage.removeItem('user')
  },
  current: () => {
    try { return JSON.parse(localStorage.getItem('user')) } catch { return null }
  }
}
