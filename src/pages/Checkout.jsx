import { useState } from 'react'
import { MessageCircle, CircleCheck } from 'lucide-react'
import Container from '../components/ui/Container'
import Button from '../components/ui/Button'
import OrderSummary from '../components/cart/OrderSummary'
import { useCart } from '../context/CartContext'
import { createOrder } from '../services/orderService'
import { maskPhone } from '../utils/format'
import { buildOrderMessage, whatsappLink } from '../utils/whatsapp'
import site from '../config/site'

const PAYMENTS = ['Pix', 'Cartão na entrega', 'Dinheiro']

const inputClass =
  'w-full rounded-xl border border-linha bg-carvao-900 px-4 py-3 text-osso placeholder:text-fumaca/60 focus:border-ouro aria-[invalid=true]:border-brasa-claro'

const emptyForm = {
  name: '',
  phone: '',
  address: '',
  neighborhood: '',
  payment: 'Pix',
  change: '',
  notes: '',
}

function validate(f) {
  const errors = {}
  if (f.name.trim().split(/\s+/).length < 2 || f.name.trim().length < 5)
    errors.name = 'Informe nome e sobrenome.'
  if (f.phone.replace(/\D/g, '').length < 10) errors.phone = 'Informe um telefone com DDD.'
  if (f.address.trim().length < 5) errors.address = 'Informe a rua e o número.'
  if (!f.neighborhood.trim()) errors.neighborhood = 'Informe o bairro.'
  return errors
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-erro`} className="mt-1.5 text-sm text-brasa-claro">
          {error}
        </p>
      )}
    </div>
  )
}

export default function Checkout() {
  const { items, subtotal, deliveryFee, total, clearCart } = useCart()
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [confirmed, setConfirmed] = useState(null)

  const update = (field) => (e) => {
    let value = e.target.value
    if (field === 'phone') value = maskPhone(value)
    if (field === 'name') {
      value = value.replace(/[^\p{L}\s'-]/gu, '').replace(/\s{2,}/g, ' ')
    }
    setForm((f) => ({ ...f, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus()
      return
    }

    const order = {
      customer: {
        name: form.name.trim(),
        phone: form.phone,
        address: form.address.trim(),
        neighborhood: form.neighborhood.trim(),
        notes: form.notes.trim(),
      },
      payment: form.payment,
      change: form.payment === 'Dinheiro' ? form.change.trim() : '',
      items: items.map(({ id, name, price, qty }) => ({ id, name, price, qty })),
      subtotal,
      deliveryFee,
      total,
    }

    setSubmitting(true)
    setSubmitError('')
    try {
      const { id } = await createOrder(order)
      setConfirmed({ ...order, id })
      clearCart()
      window.scrollTo(0, 0)
    } catch {
      setSubmitError('Não foi possível registrar o pedido. Verifique sua conexão e tente novamente.')
    } finally {
      setSubmitting(false)
    }
  }

  // Tela de confirmação
  if (confirmed) {
    const link = whatsappLink(site.whatsapp, buildOrderMessage(confirmed))
    return (
      <Container className="flex flex-col items-center py-20 text-center">
        <CircleCheck size={56} className="text-ouro" />
        <h1 className="mt-6 text-3xl font-semibold md:text-4xl">Pedido {confirmed.id} registrado</h1>
        <p className="mt-3 max-w-md text-fumaca">
          Falta um passo: envie o pedido pelo WhatsApp para a pizzaria confirmar. A entrega leva em média{' '}
          {site.deliveryTime}.
        </p>
        <Button variant="gold" href={link} target="_blank" rel="noopener noreferrer" className="mt-8">
          <MessageCircle size={18} />
          Enviar pelo WhatsApp
        </Button>
        <Button to="/" variant="outline" className="mt-3">
          Voltar ao início
        </Button>
      </Container>
    )
  }

  if (items.length === 0) {
    return (
      <Container className="flex flex-col items-center py-24 text-center">
        <h1 className="text-3xl font-semibold">Não há itens para finalizar</h1>
        <p className="mt-3 text-fumaca">Adicione produtos ao carrinho antes de continuar.</p>
        <Button to="/cardapio" className="mt-8">
          Ver cardápio
        </Button>
      </Container>
    )
  }

  const describe = (id) => (errors[id] ? `${id}-erro` : undefined)

  return (
    <Container className="py-12 md:py-16">
      <h1 className="text-4xl font-semibold md:text-5xl">Finalizar pedido</h1>

      <div className="mt-10 grid gap-10 lg:grid-cols-5">
        <form onSubmit={handleSubmit} noValidate className="space-y-5 lg:col-span-3">
          <Field id="name" label="Nome completo" error={errors.name}>
            <input
              id="name"
              autoComplete="name"
              value={form.name}
              onChange={update('name')}
              aria-invalid={!!errors.name}
              aria-describedby={describe('name')}
              className={inputClass}
            />
          </Field>

          <Field id="phone" label="Telefone com DDD" error={errors.phone}>
            <input
              id="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="(00) 00000-0000"
              value={form.phone}
              onChange={update('phone')}
              aria-invalid={!!errors.phone}
              aria-describedby={describe('phone')}
              className={inputClass}
            />
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="address" label="Rua e número" error={errors.address}>
              <input
                id="address"
                autoComplete="street-address"
                value={form.address}
                onChange={update('address')}
                aria-invalid={!!errors.address}
                aria-describedby={describe('address')}
                className={inputClass}
              />
            </Field>
            <Field id="neighborhood" label="Bairro" error={errors.neighborhood}>
              <input
                id="neighborhood"
                value={form.neighborhood}
                onChange={update('neighborhood')}
                aria-invalid={!!errors.neighborhood}
                aria-describedby={describe('neighborhood')}
                className={inputClass}
              />
            </Field>
          </div>

          <fieldset>
            <legend className="mb-1.5 text-sm font-medium">Forma de pagamento</legend>
            <div className="grid gap-3 sm:grid-cols-3">
              {PAYMENTS.map((p) => (
                <label key={p} className="cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value={p}
                    checked={form.payment === p}
                    onChange={update('payment')}
                    className="peer sr-only"
                  />
                  <span className="block rounded-xl border border-linha px-4 py-3 text-center transition-colors peer-checked:border-ouro peer-checked:bg-ouro/10 peer-checked:text-ouro peer-focus-visible:outline-2 peer-focus-visible:outline-ouro">
                    {p}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          {form.payment === 'Dinheiro' && (
            <Field id="change" label="Troco para quanto? (opcional)">
              <input
                id="change"
                inputMode="decimal"
                placeholder="Ex.: R$ 100,00"
                value={form.change}
                onChange={update('change')}
                className={inputClass}
              />
            </Field>
          )}

          <Field id="notes" label="Observações (opcional)">
            <textarea
              id="notes"
              rows={3}
              maxLength={300}
              placeholder="Ponto de referência, sem cebola, etc."
              value={form.notes}
              onChange={update('notes')}
              className={`${inputClass} resize-none`}
            />
          </Field>

          {submitError && (
            <p role="alert" className="rounded-xl border border-brasa-claro/50 bg-brasa/10 px-4 py-3 text-sm text-brasa-claro">
              {submitError}
            </p>
          )}

          <Button type="submit" disabled={submitting} className="w-full sm:w-auto">
            {submitting ? 'Registrando pedido...' : 'Confirmar pedido'}
          </Button>
        </form>

        <div className="lg:col-span-2">
          <OrderSummary showItems />
        </div>
      </div>
    </Container>
  )
}
