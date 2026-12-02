// Cliente HTTP: único ponto de contato com o back end.
const BASE_URL = import.meta.env.VITE_API_URL ?? ''

export const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false'

export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

async function request(path, { headers, ...options } = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...headers },
    ...options,
  })

  if (!response.ok) {
    throw new Error(`Erro ${response.status} ao acessar ${path}`)
  }
  return response.status === 204 ? null : response.json()
}

const api = {
  get: (path) => request(path),
  post: (path, body) => request(path, { method: 'POST', body: JSON.stringify(body) }),
}

export default api
