import { useCart } from '../../context/CartContext'
import { formatPrice } from '../../utils/format'

export default function OrderSummary({ showItems = false, children }) {
  const { items, subtotal, deliveryFee, total } = useCart()

  return (
    <aside className="rounded-2xl border border-linha bg-carvao-900 p-6 lg:sticky lg:top-24">
      <h2 className="font-display text-2xl font-semibold">Resumo do pedido</h2>

      {showItems && (
        <ul className="mt-4 divide-y divide-linha text-sm">
          {items.map((i) => (
            <li key={i.id} className="flex justify-between gap-3 py-2.5">
              <span>
                {i.qty}× {i.name}
              </span>
              <span className="flex-none text-fumaca">{formatPrice(i.price * i.qty)}</span>
            </li>
          ))}
        </ul>
      )}

      <dl className="mt-4 space-y-2 border-t border-linha pt-4 text-sm">
        <div className="flex justify-between">
          <dt className="text-fumaca">Subtotal</dt>
          <dd>{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-fumaca">Taxa de entrega</dt>
          <dd>{formatPrice(deliveryFee)}</dd>
        </div>
        <div className="flex justify-between pt-2 text-lg font-bold">
          <dt>Total</dt>
          <dd>{formatPrice(total)}</dd>
        </div>
      </dl>

      {children && <div className="mt-6">{children}</div>}
    </aside>
  )
}
