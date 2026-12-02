import { ShoppingBag } from 'lucide-react'
import Container from '../components/ui/Container'
import Button from '../components/ui/Button'
import CartItem from '../components/cart/CartItem'
import OrderSummary from '../components/cart/OrderSummary'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'
import site from '../config/site'

export default function Cart() {
  const { items, subtotal, clearCart } = useCart()
  const belowMinimum = subtotal < site.minOrder

  if (items.length === 0) {
    return (
      <Container className="flex flex-col items-center py-24 text-center">
        <ShoppingBag size={48} className="text-ouro" />
        <h1 className="mt-6 text-3xl font-semibold">Seu carrinho está vazio</h1>
        <p className="mt-3 max-w-sm text-fumaca">Escolha uma pizza no cardápio para começar o pedido.</p>
        <Button to="/cardapio" className="mt-8">
          Ver cardápio
        </Button>
      </Container>
    )
  }

  return (
    <Container className="py-12 md:py-16">
      <div className="flex items-end justify-between gap-4">
        <h1 className="text-4xl font-semibold md:text-5xl">Seu carrinho</h1>
        <button type="button" onClick={clearCart} className="text-sm text-fumaca underline hover:text-brasa-claro">
          Esvaziar carrinho
        </button>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-5">
        <ul className="divide-y divide-linha border-y border-linha lg:col-span-3">
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </ul>

        <div className="lg:col-span-2">
          <OrderSummary>
            {belowMinimum && (
              <p className="mb-4 text-sm text-ouro">
                O pedido mínimo é {formatPrice(site.minOrder)}. Adicione mais itens para continuar.
              </p>
            )}
            {belowMinimum ? (
              <Button disabled className="w-full">
                Finalizar pedido
              </Button>
            ) : (
              <Button to="/finalizar" className="w-full">
                Finalizar pedido
              </Button>
            )}
            <Button to="/cardapio" variant="outline" className="mt-3 w-full">
              Continuar escolhendo
            </Button>
          </OrderSummary>
        </div>
      </div>
    </Container>
  )
}
