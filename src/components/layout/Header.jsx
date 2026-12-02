import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ShoppingBag, Menu, X } from 'lucide-react'
import Container from '../ui/Container'
import { useCart } from '../../context/CartContext'
import site from '../../config/site'

const links = [
  { to: '/', label: 'Início', end: true },
  { to: '/cardapio', label: 'Cardápio' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const { totalItems } = useCart()

  const linkClass = ({ isActive }) =>
    `transition-colors hover:text-ouro ${isActive ? 'text-ouro' : 'text-osso'}`

  return (
    <header className="sticky top-0 z-40 border-b border-linha bg-carvao-950/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img src="/images/logo.png" alt="" className="h-10 w-10 object-contain" />
          <span className="font-display text-xl font-semibold">{site.name}</span>
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <Link
            to="/carrinho"
            aria-label={`Carrinho, ${totalItems} ${totalItems === 1 ? 'item' : 'itens'}`}
            className="relative rounded-full p-3 transition-colors hover:text-ouro"
          >
            <ShoppingBag size={22} />
            {totalItems > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brasa px-1 text-xs font-bold text-white">
                {totalItems}
              </span>
            )}
          </Link>
          <button
            type="button"
            className="rounded-full p-3 md:hidden"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </Container>

      {open && (
        <nav aria-label="Principal (mobile)" className="border-t border-linha md:hidden">
          <Container className="flex flex-col py-2">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                onClick={() => setOpen(false)}
                className={(state) => `py-3 text-lg ${linkClass(state)}`}
              >
                {l.label}
              </NavLink>
            ))}
          </Container>
        </nav>
      )}
    </header>
  )
}
