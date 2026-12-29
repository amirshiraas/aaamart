import { Link } from 'react-router'
import { AddToBasket } from '@/features/cart/components/AddToBasket'
import { rupees } from '@/shared/lib/format'
import type { Product } from '../data/products'
import { ProductImage } from './ProductImage'

export function ProductCard({ product }: { product: Product }) {
  return (
    <li className="flex flex-col">
      <Link to={`/product/${product.slug}`} className="group rounded-xl">
        <ProductImage product={product} />
        <h3 className="mt-3 font-sans text-[0.95rem] leading-snug font-medium group-hover:underline">{product.name}</h3>
      </Link>
      <p className="mt-1 mb-3 font-display text-xl font-extrabold text-leaf">{rupees(product.price)}</p>
      <div className="mt-auto flex flex-col">
        <AddToBasket product={product} />
      </div>
    </li>
  )
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 xl:grid-cols-4">
      {products.map((p) => <ProductCard key={p.code} product={p} />)}
    </ul>
  )
}
