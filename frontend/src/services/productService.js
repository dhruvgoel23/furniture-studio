import { apiFetch } from './api'

const normalize = (p) => ({ ...p, id: p._id || p.id })

export const productService = {
  list: async (category) => {
    const query = category && category !== 'All' ? `?category=${encodeURIComponent(category)}` : ''
    const data = await apiFetch(`/products${query}`)
    return data.map(normalize)
  },
  get: async (id) => normalize(await apiFetch(`/products/${id}`)),
  create: async (data) => normalize(await apiFetch('/products', { method: 'POST', body: JSON.stringify(data) })),
  update: async (id, data) => normalize(await apiFetch(`/products/${id}`, { method: 'PUT', body: JSON.stringify(data) })),
  remove: async (id) => apiFetch(`/products/${id}`, { method: 'DELETE' })
}
