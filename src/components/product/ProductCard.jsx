import { useEffect, useRef, useState } from 'react'
import { Plus, Check } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { formatPrice } from '../../utils/format'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  function handleAdd() {
    addItem(product)
    setAdded(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setAdded(false), 1400)
  }

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-linha bg-carvao-900">
      <div className="relative aspect-square bg-carvao-800">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        {product.tag && (
          <span className="absolute left-3 top-3 rounded-full bg-carvao-950/85 px-3 py-1 text-xs font-medium text-ouro">
            {product.tag}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="font-display text-xl font-semibold leading-tight">{product.name}</h3>
        <p className="line-clamp-2 text-sm text-fumaca">{product.description}</p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <span className="text-lg font-bold">{formatPrice(product.price)}</span>
          <button
            type="button"
            onClick={handleAdd}
            aria-label={`Adicionar ${product.name} ao carrinho`}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-colors duration-200 ${
              added ? 'bg-ouro text-carvao-950' : 'bg-brasa text-white hover:bg-brasa-claro'
            }`}
          >
            {added ? <Check size={16} /> : <Plus size={16} />}
            <span aria-live="polite">{added ? 'Adicionado' : 'Adicionar'}</span>
          </button>
        </div>
      </div>
    </article>
  )
}
