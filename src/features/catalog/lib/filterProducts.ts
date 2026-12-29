import { categoryName, type Product } from '../data/products.ts'

export const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'name', label: 'Name: A to Z' },
] as const

export const priceBands = [
  { value: '0-500', label: 'Rs 500 and under', min: 0, max: 500 },
  { value: '501-1500', label: 'Rs 501 – 1,500', min: 501, max: 1500 },
  { value: '1501-3000', label: 'Rs 1,501 – 3,000', min: 1501, max: 3000 },
  { value: '3001-', label: 'Over Rs 3,000', min: 3001, max: Infinity },
] as const

export interface ProductFilters {
  query: string
  categories: string[]
  bands: string[]
  sort: string
}

export function filterProducts(all: Product[], { query, categories, bands, sort }: ProductFilters) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const chosenBands = priceBands.filter((b) => bands.includes(b.value))

  const matches = all.filter((p) => {
    const text = `${p.name} ${p.keywords} ${p.code} ${categoryName(p.category)}`.toLowerCase()
    return (
      words.every((w) => text.includes(w)) &&
      (categories.length === 0 || categories.includes(p.category)) &&
      (chosenBands.length === 0 || chosenBands.some((b) => p.price >= b.min && p.price <= b.max))
    )
  })

  switch (sort) {
    case 'price-asc':
      return matches.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return matches.sort((a, b) => b.price - a.price)
    case 'name':
      return matches.sort((a, b) => a.name.localeCompare(b.name))
    default:
      return matches.sort((a, b) => Number(!!b.featured) - Number(!!a.featured))
  }
}
