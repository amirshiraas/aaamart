import { describe, expect, it } from 'vitest'
import { products } from '../src/features/catalog/data/products.ts'
import { filterProducts } from '../src/features/catalog/lib/filterProducts.ts'
import { normalisePhone } from '../src/features/checkout/lib/orderInput.ts'
import { calculateTotals } from '../src/features/checkout/lib/pricing.ts'

const lines = [{ price: 550, quantity: 2 }, { price: 1365, quantity: 1 }] // Rs 2,465

describe('totals', () => {
  it('charges full price without an offer', () => {
    expect(calculateTotals(lines, { newCustomer: false, followBonus: false }).total).toBe(2465)
  })
  it('takes 15% off for new customers and 30% when they also follow', () => {
    expect(calculateTotals(lines, { newCustomer: true, followBonus: false }).total).toBe(2465 - 370)
    expect(calculateTotals(lines, { newCustomer: true, followBonus: true }).total).toBe(2465 - 740)
  })
  it('never gives the follow discount on its own', () => {
    expect(calculateTotals(lines, { newCustomer: false, followBonus: true }).total).toBe(2465)
  })
})

describe('phone numbers', () => {
  it.each(['0771234567', '771234567', '+94 77 123 4567', '0094771234567', '077-123-4567'])('accepts %s', (raw) => {
    expect(normalisePhone(raw)).toBe('94771234567')
  })
  it.each(['', '12345', '07712345678', 'abc', '+44 7700 900123'])('rejects "%s"', (raw) => {
    expect(normalisePhone(raw)).toBeNull()
  })
})

describe('catalogue', () => {
  const search = (over: object) =>
    filterProducts(products, { query: '', categories: [], bands: [], sort: 'featured', ...over }).map((p) => p.code)

  it('has unique codes and slugs', () => {
    expect(products).toHaveLength(30)
    expect(new Set(products.map((p) => p.code)).size).toBe(30)
    expect(new Set(products.map((p) => p.slug)).size).toBe(30)
  })
  it('searches names and keywords', () => {
    expect(search({ query: 'waffle' }).sort()).toEqual(['AM-004', 'AM-005'])
    expect(search({ query: 'cat' })).toContain('AM-012')
  })
  it('combines category, price and sort', () => {
    expect(search({ categories: ['kitchen-tools'], bands: ['0-500'], sort: 'price-asc' })).toEqual(['AM-010', 'AM-024', 'AM-008'])
  })
})
