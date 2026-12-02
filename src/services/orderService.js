import api, { USE_MOCK, wait } from './api'

// Back end: POST /orders -> { id }
export async function createOrder(order) {
  if (USE_MOCK) {
    await wait(800)
    return { id: `FN-${Math.floor(1000 + Math.random() * 9000)}` }
  }
  return api.post('/orders', order)
}
