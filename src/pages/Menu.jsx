import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import Container from '../components/ui/Container'
import Button from '../components/ui/Button'
import CategoryFilter from '../components/product/CategoryFilter'
import ProductCard from '../components/product/ProductCard'
import ProductSkeleton from '../components/product/ProductSkeleton'
import { useProducts } from '../hooks/useProducts'
import { useCart } from '../context/CartContext'
import { CATEGORIES } from '../data/products'
import { formatPrice } from '../utils/format'

const normalize = (text) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

export default function Menu() {
  const { products, loading, error, reload } = useProducts()
  const { totalItems, subtotal } = useCart()
  const [category, setCategory] = useState('todos')
  const [query, setQuery] = useState('')

  const visible = useMemo(() => {
    const q = normalize(query.trim())
    return products.filter(
      (p) =>
        (category === 'todos' || p.category === category) &&
        (q === '' || normalize(`${p.name} ${p.description}`).includes(q)),
    )
  }, [products, category, query])

  return (
    <section className="pb-28 pt-12 md:pb-20 md:pt-16">
      <Container>
        <h1 className="text-4xl font-semibold md:text-5xl">Cardápio</h1>
        <p className="mt-3 text-fumaca">Escolha seus sabores e adicione ao carrinho.</p>

        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <CategoryFilter categories={CATEGORIES} active={category} onChange={setCategory} />
          <div className="relative md:w-72">
            <label htmlFor="busca" className="sr-only">
              Buscar no cardápio
            </label>
            <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-fumaca" />
            <input
              id="busca"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar no cardápio"
              className="w-full rounded-full border border-linha bg-carvao-900 py-3 pl-11 pr-4 placeholder:text-fumaca/70 focus:border-ouro"
            />
          </div>
        </div>

        {error ? (
          <div className="mt-10 rounded-2xl border border-linha bg-carvao-900 p-8 text-center">
            <p className="text-fumaca">{error}</p>
            <Button variant="outline" className="mt-4" onClick={reload}>
              Tentar novamente
            </Button>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {loading
              ? Array.from({ length: 6 }, (_, i) => <ProductSkeleton key={i} />)
              : visible.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}

        {!loading && !error && visible.length === 0 && (
          <p className="mt-10 text-center text-fumaca">
            Nenhum item encontrado. Tente outra categoria ou outro termo de busca.
          </p>
        )}
      </Container>

      {totalItems > 0 && (
        <Link
          to="/carrinho"
          className="fixed inset-x-4 bottom-4 z-30 flex items-center justify-between rounded-full bg-brasa px-6 py-4 font-medium text-white shadow-lg md:hidden"
        >
          <span>
            Ver carrinho ({totalItems} {totalItems === 1 ? 'item' : 'itens'})
          </span>
          <span>{formatPrice(subtotal)}</span>
        </Link>
      )}
    </section>
  )
}
