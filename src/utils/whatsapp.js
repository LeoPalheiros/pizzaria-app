import { formatPrice } from './format'

export function whatsappLink(phone, text) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
}

export function buildOrderMessage(order) {
  const { customer, items, subtotal, deliveryFee, total, payment, change } = order
  const lines = [
    `*Novo pedido${order.id ? ` ${order.id}` : ''}*`,
    '',
    ...items.map((i) => `${i.qty}x ${i.name} - ${formatPrice(i.price * i.qty)}`),
    '',
    `Subtotal: ${formatPrice(subtotal)}`,
    `Entrega: ${formatPrice(deliveryFee)}`,
    `*Total: ${formatPrice(total)}*`,
    '',
    `Pagamento: ${payment}${change ? ` (troco para ${change})` : ''}`,
    '',
    `Cliente: ${customer.name}`,
    `Telefone: ${customer.phone}`,
    `Endereço: ${customer.address} - ${customer.neighborhood}`,
  ]
  if (customer.notes) lines.push(`Observações: ${customer.notes}`)
  return lines.join('\n')
}
