import { SlidersHorizontal } from 'lucide-react'
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { useTitle } from '@/shared/lib/useTitle'
import { Filters } from '../components/Filters'
import { ProductGrid } from '../components/ProductCard'
import { categories, products } from '../data/products'
import { filterProducts, sortOptions } from '../lib/filterProducts'

/** Filters live in the web address, so results can be shared and the Back button works. */
export function ShopPage() {
  const [params, setParams] = useSearchParams()
  const [filtersOpen, setFiltersOpen] = useState(false)

  const query = params.get('q') ?? ''
  const chosenCategories = params.getAll('category')
  const chosenBands = params.getAll('price')
  const sort = params.get('sort') ?? 'featured'
  const results = filterProducts(products, { query, categories: chosenCategories, bands: chosenBands, sort })
  const activeCount = chosenCategories.length + chosenBands.length

  const onlyCategory = chosenCategories.length === 1 && categories.find((c) => c.slug === chosenCategories[0])
  const title = query ? `Results for “${query}”` : onlyCategory ? onlyCategory.name : 'All products'
  useTitle(title)

  const update = (change: (next: URLSearchParams) => void) => {
    const next = new URLSearchParams(params)
    change(next)
    setParams(next, { replace: true, preventScrollReset: true })
  }
  const toggle = (key: string, value: string) =>
    update((next) => (next.has(key, value) ? next.delete(key, value) : next.append(key, value)))

  return (
    <div className="page pt-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl">{title}</h1>
          <p className="text-gray-600" role="status">{results.length} {results.length === 1 ? 'product' : 'products'}</p>
        </div>
        <div className="flex w-full items-center gap-3 sm:w-auto">
          <button type="button" className="btn-outline flex-1 lg:hidden" aria-expanded={filtersOpen} onClick={() => setFiltersOpen(!filtersOpen)}>
            <SlidersHorizontal size={18} aria-hidden /> Filters{activeCount > 0 && ` (${activeCount})`}
          </button>
          <label className="flex-1 sm:w-56">
            <span className="sr-only">Sort by</span>
            <select className="field" value={sort} onChange={(e) => update((next) => next.set('sort', e.target.value))}>
              {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </label>
        </div>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[14rem_1fr] lg:items-start">
        <aside aria-label="Filters" className={`${filtersOpen ? '' : 'hidden'} rounded-2xl border border-gray-200 p-5 lg:block lg:border-0 lg:p-0`}>
          <Filters chosenCategories={chosenCategories} chosenBands={chosenBands} onToggle={toggle} />
          {activeCount > 0 && (
            <button type="button" className="link mt-4 py-2" onClick={() => update((next) => { next.delete('category'); next.delete('price') })}>
              Clear filters
            </button>
          )}
        </aside>
        {results.length > 0 ? (
          <ProductGrid products={results} />
        ) : (
          <div className="py-10">
            <p className="text-lg font-semibold">Nothing matches that.</p>
            <p className="mt-1 mb-5 text-gray-600">Try a shorter word, or remove a filter.</p>
            <Link to="/shop" className="btn-primary">See all products</Link>
          </div>
        )}
      </div>
    </div>
  )
}
