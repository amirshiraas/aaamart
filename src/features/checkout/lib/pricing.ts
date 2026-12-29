import { store, type StoreConfig } from '../../../shared/config/store.ts'

/** Which first-order discounts apply. Decided by the server. */
export interface Eligibility {
  newCustomer: boolean
  followBonus: boolean
}

export interface Totals {
  subtotal: number
  newCustomerDiscount: number
  followDiscount: number
  deliveryFee: number | null
  /** Excludes delivery while the fee is still to be confirmed */
  total: number
}

const percentOf = (amount: number, percent: number) => Math.round((amount * percent) / 100)

/** Used by both the browser (preview) and the server (the real order), so they always agree. */
export function calculateTotals(
  lines: { price: number; quantity: number }[],
  { newCustomer, followBonus }: Eligibility,
  config: StoreConfig = store,
): Totals {
  const subtotal = lines.reduce((sum, l) => sum + l.price * l.quantity, 0)
  const newCustomerDiscount = newCustomer ? percentOf(subtotal, config.offers.newCustomerPercent) : 0
  // The follow bonus is an extra on top of the new-customer discount, never on its own
  const followDiscount = newCustomer && followBonus ? percentOf(subtotal, config.offers.followPercent) : 0
  return {
    subtotal,
    newCustomerDiscount,
    followDiscount,
    deliveryFee: config.deliveryFee,
    total: subtotal - newCustomerDiscount - followDiscount + (config.deliveryFee ?? 0),
  }
}
