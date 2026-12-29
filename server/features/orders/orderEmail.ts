import { paymentMethods, type PaymentMethod } from '../../../src/features/checkout/lib/orderInput.ts'
import type { Totals } from '../../../src/features/checkout/lib/pricing.ts'
import { rupees } from '../../../src/shared/lib/format.ts'
import { escapeHtml, type Mail } from '../../shared/mail.ts'

export interface OrderLine {
  code: string
  name: string
  price: number
  quantity: number
}

export interface OrderRow {
  id: string
  order_no: string
  name: string
  phone: string
  email: string
  address: string
  city: string
  notes: string
  payment: PaymentMethod
  items: OrderLine[]
  totals: Totals
  social_handle: string | null
  created_at: Date
}

export function orderEmail(order: OrderRow, to: string): Mail {
  const { totals } = order
  const localPhone = `0${order.phone.slice(2)}`
  const placed = order.created_at.toLocaleString('en-GB', {
    timeZone: 'Asia/Colombo',
    dateStyle: 'medium',
    timeStyle: 'short',
  })

  const customer: [string, string][] = [
    ['Name', order.name],
    ['Phone', localPhone],
    ['Email', order.email || '-'],
    ['Address', `${order.address}, ${order.city}`],
    ['Payment', paymentMethods[order.payment]],
    ['Notes', order.notes || '-'],
    ['Placed', placed],
  ]
  const money: [string, string][] = [['Subtotal', rupees(totals.subtotal)]]
  if (totals.newCustomerDiscount) money.push(['New customer discount', `- ${rupees(totals.newCustomerDiscount)}`])
  if (totals.followDiscount) money.push(['Social follow discount', `- ${rupees(totals.followDiscount)}`])
  money.push(['Delivery', totals.deliveryFee === null ? 'Tell the customer on the call' : rupees(totals.deliveryFee)])
  money.push([totals.deliveryFee === null ? 'TOTAL before delivery' : 'TOTAL', rupees(totals.total)])

  const check = totals.followDiscount
    ? `CHECK FIRST: this customer says they follow all our pages as "${order.social_handle}". If they don't, add back ${rupees(totals.followDiscount)}.`
    : ''

  const e = escapeHtml
  const rows = (pairs: [string, string][]) =>
    pairs
      .map(([k, v]) => `<tr><td style="padding:4px 16px 4px 0;color:#4B5563">${e(k)}</td><td style="padding:4px 0"><b>${e(v)}</b></td></tr>`)
      .join('')

  return {
    to,
    replyTo: order.email || undefined,
    subject: `New order ${order.order_no}: ${rupees(totals.total)}, ${paymentMethods[order.payment]}, ${order.city}`,
    text: [
      `New order ${order.order_no}. Call ${localPhone} to confirm.`,
      check,
      customer.map(([k, v]) => `${k}: ${v}`).join('\n'),
      order.items.map((i) => `${i.quantity} x ${i.name} (${i.code}) = ${rupees(i.price * i.quantity)}`).join('\n'),
      money.map(([k, v]) => `${k}: ${v}`).join('\n'),
    ]
      .filter(Boolean)
      .join('\n\n'),
    html: `<div style="font-family:Arial,sans-serif;color:#1F2937;max-width:600px">
<h2 style="color:#0B5D3B;margin:0 0 12px">New order ${e(order.order_no)}</h2>
<p><a href="tel:+${order.phone}" style="background:#0B5D3B;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none">Call ${localPhone}</a>
&nbsp; <a href="https://wa.me/${order.phone}" style="color:#0B5D3B">WhatsApp</a></p>
${check ? `<p style="background:#FEF3C7;padding:12px;border-radius:8px"><b>${e(check)}</b></p>` : ''}
<table style="border-collapse:collapse">${rows(customer)}</table>
<h3 style="margin:20px 0 4px">Items</h3>
<table style="border-collapse:collapse;width:100%">${order.items
      .map((i) => `<tr style="border-bottom:1px solid #E5E7EB"><td style="padding:8px 0"><b>${i.quantity} ×</b> ${e(i.name)} <span style="color:#6B7280">${e(i.code)}</span></td><td style="text-align:right">${rupees(i.price * i.quantity)}</td></tr>`)
      .join('')}</table>
<table style="border-collapse:collapse;margin-top:12px">${rows(money)}</table>
</div>`,
  }
}
