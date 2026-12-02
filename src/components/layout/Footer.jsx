import { Clock, MapPin, MessageCircle, Bike } from 'lucide-react'
import Container from '../ui/Container'
import site from '../../config/site'
import { whatsappLink } from '../../utils/whatsapp'

export default function Footer() {
  return (
    <footer className="border-t border-linha bg-carvao-900">
      <Container className="grid gap-10 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <img src="/images/logo.png" alt="" className="h-10 w-10 object-contain" />
            <span className="font-display text-xl font-semibold">{site.name}</span>
          </div>
          <p className="mt-4 max-w-xs text-fumaca">{site.tagline}. Massa de longa fermentação e ingredientes frescos.</p>
        </div>

        <ul className="space-y-3 text-fumaca">
          <li className="flex items-start gap-3">
            <MapPin size={18} className="mt-0.5 flex-none text-ouro" />
            <span>
              {site.address}
              <br />
              {site.city}
            </span>
          </li>
          <li className="flex items-start gap-3">
            <Clock size={18} className="mt-0.5 flex-none text-ouro" />
            <span>{site.hours}</span>
          </li>
          <li className="flex items-start gap-3">
            <Bike size={18} className="mt-0.5 flex-none text-ouro" />
            <span>
              Entrega em {site.deliveryTime}
            </span>
          </li>
        </ul>

        <div>
          <p className="text-fumaca">Dúvidas ou pedidos especiais?</p>
          <a
            href={whatsappLink(site.whatsapp, 'Olá! Tenho uma dúvida sobre o cardápio.')}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 font-medium text-ouro hover:underline"
          >
            <MessageCircle size={18} />
            {site.phoneDisplay}
          </a>
        </div>
      </Container>
      <div className="border-t border-linha py-5 text-center text-sm text-fumaca">
        © {new Date().getFullYear()} {site.name}. Todos os direitos reservados.
      </div>
    </footer>
  )
}
