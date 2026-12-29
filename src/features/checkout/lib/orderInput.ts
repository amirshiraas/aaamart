export const paymentMethods = { cod: 'Cash on delivery', bank: 'Bank transfer' } as const
export type PaymentMethod = keyof typeof paymentMethods

export interface OrderInput {
  requestId: string
  name: string
  phone: string
  email: string
  address: string
  city: string
  notes: string
  payment: PaymentMethod
  items: { code: string; quantity: number }[]
  expectedTotal: number
}

export const MAX_QUANTITY = 20

/** Accepts 0771234567, 771234567, +94 77 123 4567. Returns 94771234567, or null if invalid. */
export function normalisePhone(raw: string): string | null {
  const digits = raw.replace(/[\s\-().+]/g, '').replace(/^0094/, '94')
  const national = digits.replace(/^94(?=\d{9}$)/, '').replace(/^0(?=\d{9}$)/, '')
  return /^[1-9]\d{8}$/.test(national) ? `94${national}` : null
}

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
