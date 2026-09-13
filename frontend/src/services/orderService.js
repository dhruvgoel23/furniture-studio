import { apiFetch } from './api'

const normalize = (o) => ({ ...o, id: o._id || o.id })

export const orderService = {
  listMine: async () => (await apiFetch('/orders/my')).map(normalize),
  listAll: async () => (await apiFetch('/orders')).map(normalize),
  create: async (cart, total, shippingAddress, paymentMethod) => {
    const items = cart.map(({ id, name, price, quantity }) => ({ product: id, name, price, quantity }))
    return normalize(await apiFetch('/orders', {
      method: 'POST',
      body: JSON.stringify({ items, total, shippingAddress, paymentMethod })
    }))
  },
  updateStatus: async (id, status) => normalize(await apiFetch(`/orders/${id}/status`, { method: 'PUT', body: JSON.stringify({ status }) }))
}