import api, { USE_MOCK, wait } from './api'
import { products } from '../data/products'

// Back end: GET /products -> array de produtos (formato em INTEGRACAO.md)
export async function getProducts() {
  if (USE_MOCK) {
    await wait(400)
    return products
  }
  return api.get('/products')
}
