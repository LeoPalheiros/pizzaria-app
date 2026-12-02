import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import site from '../config/site'

const CartContext = createContext(null)
const STORAGE_KEY = 'forno-nobre:cart'

function reducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const exists = state.some((i) => i.id === action.item.id)
      if (exists) {
        return state.map((i) => (i.id === action.item.id ? { ...i, qty: i.qty + 1 } : i))
      }
      const { id, name, price, image } = action.item
      return [...state, { id, name, price, image, qty: 1 }]
    }
    case 'SET_QTY':
      return state
        .map((i) => (i.id === action.id ? { ...i, qty: action.qty } : i))
        .filter((i) => i.qty > 0)
    case 'REMOVE':
      return state.filter((i) => i.id !== action.id)
    case 'CLEAR':
      return []
    default:
      return state
  }
}

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, [], loadInitialState)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      /* armazenamento indisponível: o carrinho segue funcionando em memória */
    }
  }, [items])

  const value = useMemo(() => {
    const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0)
    const deliveryFee = items.length > 0 ? site.deliveryFee : 0
    return {
      items,
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
      totalItems: items.reduce((sum, i) => sum + i.qty, 0),
      addItem: (item) => dispatch({ type: 'ADD', item }),
      setQty: (id, qty) => dispatch({ type: 'SET_QTY', id, qty }),
      removeItem: (id) => dispatch({ type: 'REMOVE', id }),
      clearCart: () => dispatch({ type: 'CLEAR' }),
    }
  }, [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart precisa estar dentro de <CartProvider>')
  return context
}
