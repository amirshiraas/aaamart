import { Link } from 'react-router'
import { ProductImage } from '@/features/catalog/components/ProductImage'
import { categories, findProduct, type CategorySlug } from '@/features/catalog/data/products'

const cover: Record<CategorySlug, string> = {
  'kitchen-appliances': 'AM-004',
  'kitchen-tools': 'AM-025',
  'cleaning-bath': 'AM-001',
  'home-fixes': 'AM-017',
  'car-outdoor': 'AM-015',
  'family-pets': 'AM-020',
}

export function CategoryTiles() {
  return (
    <section className="page mt-12">
      <h2 className="mb-5 text-3xl">Shop by category</h2>
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {categories.map((c) => (
          <li key={c.slug}>
            <Link to={`/shop?category=${c.slug}`} className="group block rounded-xl">
              <ProductImage product={findProduct(cover[c.slug])!} />
              <span className="mt-2 block font-semibold group-hover:underline">{c.name}</span>
              <span className="block text-sm text-gray-600">{c.blurb}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
