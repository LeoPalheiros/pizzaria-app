import { Minus, Plus, Trash2 } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { formatPrice } from '../../utils/format'

export default function CartItem({ item }) {
  const { setQty, removeItem } = useCart()

  return (
    <li className="flex gap-4 py-5">
      <img src={item.image} alt="" className="h-20 w-20 flex-none rounded-xl object-cover sm:h-24 sm:w-24" />

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-semibold leading-tight">{item.name}</h3>
          <button
            type="button"
            onClick={() => removeItem(item.id)}
            aria-label={`Remover ${item.name}`}
            className="-m-2 p-2 text-fumaca transition-colors hover:text-brasa-claro"
          >
            <Trash2 size={18} />
          </button>
        </div>
        <p className="text-sm text-fumaca">{formatPrice(item.price)} cada</p>

        <div className="mt-auto flex items-center justify-between pt-3">
          <div className="inline-flex items-center rounded-full border border-linha">
            <button
              type="button"
              aria-label={`Diminuir quantidade de ${item.name}`}
              onClick={() => setQty(item.id, item.qty - 1)}
              className="p-2.5 transition-colors hover:text-ouro"
            >
              <Minus size={16} />
            </button>
            <span className="min-w-8 text-center tabular-nums" aria-live="polite">
              {item.qty}
            </span>
            <button
              type="button"
              aria-label={`Aumentar quantidade de ${item.name}`}
              onClick={() => setQty(item.id, item.qty + 1)}
              className="p-2.5 transition-colors hover:text-ouro"
            >
              <Plus size={16} />
            </button>
          </div>
          <strong>{formatPrice(item.price * item.qty)}</strong>
        </div>
      </div>
    </li>
  )
}
