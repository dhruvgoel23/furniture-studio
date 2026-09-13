import { apiFetch } from './api'

export const wishlistService = {
  get: async () => {
    const products = await apiFetch('/wishlist')
    return products.map((p) => p._id || p.id)
  },
  toggle: async (id) => {
    const ids = await apiFetch(`/wishlist/${id}`, { method: 'POST' })
    return ids
  },
  remove: async (ids) => {
    // backend removes one at a time — call toggle for each id still in the wishlist
    let current = await wishlistService.get()
    for (const id of ids) {
      if (current.includes(id)) current = await wishlistService.toggle(id)
    }
    return current
  }
}