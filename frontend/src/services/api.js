// Thin fetch wrapper: attaches the access token, and retries once after a
// silent refresh if the server says the token expired (401).
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api/v1'

let accessToken = localStorage.getItem('accessToken') || null

export const setAccessToken = (token) => {
  accessToken = token
  if (token) localStorage.setItem('accessToken', token)
  else localStorage.removeItem('accessToken')
}
export const getAccessToken = () => accessToken

async function raw(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    credentials: 'include', // sends the httpOnly refresh-token cookie
    headers: {
      'Content-Type': 'application/json',
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      ...options.headers
    }
  })
  return res
}

export async function apiFetch(path, options = {}) {
  let res = await raw(path, options)

  if (res.status === 401 && accessToken) {
    // access token probably expired — try a silent refresh once
    const refreshRes = await fetch(`${BASE_URL}/auth/refresh`, { method: 'POST', credentials: 'include' })
    if (refreshRes.ok) {
      const data = await refreshRes.json()
      setAccessToken(data.accessToken)
      res = await raw(path, options)
    }
  }

  if (!res.ok) {
    let message = `Request failed (${res.status})`
    try { const body = await res.json(); message = body.message || body.errors?.[0]?.msg || message } catch {}
    throw new Error(message)
  }
  if (res.status === 204) return null
  return res.json()
}
