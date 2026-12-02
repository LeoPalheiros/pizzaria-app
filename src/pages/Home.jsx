import { Link } from 'react-router-dom'
import { Clock, Flame, Wheat, Bike } from 'lucide-react'
import Container from '../components/ui/Container'
import Button from '../components/ui/Button'
import ProductCard from '../components/product/ProductCard'
import ProductSkeleton from '../components/product/ProductSkeleton'
import { useProducts } from '../hooks/useProducts'
import site from '../config/site'
import { whatsappLink } from '../utils/whatsapp'

const steps = [
  { title: 'Escolha', text: 'Navegue pelo cardápio e adicione as pizzas e bebidas ao carrinho.' },
  { title: 'Confirme', text: 'Revise os itens, informe o endereço e a forma de pagamento.' },
  { title: 'Receba', text: 'Envie o pedido pelo WhatsApp e acompanhe a entrega até a sua porta.' },
]

const highlights = [
  { icon: Wheat, title: 'Massa de 48 horas', text: 'Fermentação lenta, que deixa a borda leve e crocante.' },
  { icon: Flame, title: 'Forno a lenha', text: 'Assada em poucos minutos, em alta temperatura.' },
  { icon: Bike, title: `Entrega em ${site.deliveryTime}`, text: 'Embalagem térmica para a pizza chegar quente.' },
]

export default function Home() {
  const { products, loading, error, reload } = useProducts()
  const featured = products.filter((p) => p.featured).slice(0, 3)

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden border-b border-linha">
        <img
          src="/images/hero.png"
          alt=""
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[75%_center] md:object-center"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-carvao-950 via-carvao-950/70 to-carvao-950/30 md:bg-linear-to-r md:from-carvao-950 md:via-carvao-950/75 md:to-transparent" />

        <Container className="flex min-h-[calc(100svh-4rem)] items-center py-16">
          <div className="max-w-xl">
            <h1 className="anim-subir text-4xl font-semibold leading-[1.1] text-balance sm:text-5xl md:text-6xl">
              Massa de 48 horas, forno a lenha e entrega ainda quente.
            </h1>
            <p className="anim-subir mt-6 max-w-md text-lg text-osso/80" style={{ animationDelay: '120ms' }}>
              Pizzas artesanais feitas na hora. Escolha os sabores, monte o pedido em poucos toques e receba em casa.
            </p>
            <div className="anim-subir mt-8 flex flex-wrap gap-3" style={{ animationDelay: '240ms' }}>
              <Button to="/cardapio">Ver cardápio</Button>
              <Button
                variant="outline"
                href={whatsappLink(site.whatsapp, 'Olá! Gostaria de fazer um pedido.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                Pedir pelo WhatsApp
              </Button>
            </div>
            <p className="anim-subir mt-6 flex items-center gap-2 text-sm text-fumaca" style={{ animationDelay: '360ms' }}>
              <Clock size={16} className="text-ouro" />
              {site.hours}
            </p>
          </div>
        </Container>
      </section>

      {/* Mais pedidas */}
      <section className="py-16 md:py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-semibold md:text-4xl">As mais pedidas</h2>
            <Link to="/cardapio" className="font-medium text-ouro hover:underline">
              Ver cardápio completo
            </Link>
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
                ? Array.from({ length: 3 }, (_, i) => <ProductSkeleton key={i} />)
                : featured.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </Container>
      </section>

      {/* Sobre */}
      <section className="border-y border-linha bg-carvao-900 py-16 md:py-24">
        <Container className="grid items-center gap-12 md:grid-cols-2">
          <img
            src="/images/about.jpg"
            alt="Pizzaiolo retirando uma pizza do forno a lenha"
            loading="lazy"
            className="aspect-4/3 w-full rounded-2xl object-cover"
          />
          <div>
            <h2 className="text-3xl font-semibold text-balance md:text-4xl">Feita devagar, assada rápido.</h2>
            <p className="mt-5 max-w-prose text-fumaca">
              Nossa massa descansa por 48 horas antes de ir ao forno. O resultado é uma borda alta, leve e com aquele
              ponto tostado que só a lenha dá. Os molhos são feitos aqui e os queijos chegam frescos toda semana.
            </p>
            <ul className="mt-8 space-y-5">
              {highlights.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-4">
                  <Icon size={22} className="mt-1 flex-none text-ouro" />
                  <div>
                    <h3 className="font-display text-lg font-semibold">{title}</h3>
                    <p className="text-sm text-fumaca">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Como pedir (sequência real, por isso numerada) */}
      <section className="py-16 md:py-24">
        <Container>
          <h2 className="text-3xl font-semibold md:text-4xl">Como pedir</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t border-linha pt-6">
                <span className="font-display text-4xl font-semibold text-ouro">{i + 1}</span>
                <h3 className="mt-3 font-display text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-fumaca">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12">
            <Button to="/cardapio">Começar meu pedido</Button>
          </div>
        </Container>
      </section>
    </>
  )
}
