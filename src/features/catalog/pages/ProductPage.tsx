import { Banknote, Landmark, PhoneCall } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { NotFoundPage } from '@/app/NotFoundPage'
import { AddToBasket } from '@/features/cart/components/AddToBasket'
import { rupees } from '@/shared/lib/format'
import { useTitle } from '@/shared/lib/useTitle'
import { ProductGrid } from '../components/ProductCard'
import { hasPhoto, ProductImage } from '../components/ProductImage'
import { categoryName, findProductBySlug, products } from '../data/products'

export function ProductPage() {
  const product = findProductBySlug(useParams().slug ?? '')
  useTitle(product?.name)
  if (!product) return <NotFoundPage what="product" />

  const related = products.filter((p) => p.category === product.category && p !== product).slice(0, 4)

  return (
    <div className="page pt-6">
      <nav aria-label="Breadcrumb" className="text-sm">
        <Link to="/shop" className="link">All products</Link>
        <span aria-hidden className="mx-2 text-gray-400">/</span>
        <Link to={`/shop?category=${product.category}`} className="link">{categoryName(product.category)}</Link>
      </nav>
      <div className="mt-5 grid gap-8 md:grid-cols-2 md:gap-12">
        <div>
          <ProductImage product={product} alt={product.name} />
          {!hasPhoto(product.code) && <p className="mt-2 text-sm text-gray-600">Illustration only. The real item will look different.</p>}
        </div>
        <div>
          <h1 className="text-3xl leading-tight sm:text-4xl">{product.name}</h1>
          <p className="mt-2 font-display text-3xl font-extrabold text-leaf">{rupees(product.price)}</p>
          <p className="mt-4 max-w-prose leading-relaxed">{product.description}</p>
          <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <AddToBasket product={product} />
            <Link to="/basket" className="link py-2">View basket</Link>
          </div>
          <ul className="mt-8 space-y-3 border-t border-gray-200 pt-6 text-[0.95rem] [&_svg]:mt-0.5 [&_svg]:shrink-0 [&_svg]:text-leaf [&>li]:flex [&>li]:gap-3">
            <li><Banknote size={20} aria-hidden /> Pay cash when it’s delivered</li>
            <li><Landmark size={20} aria-hidden /> Or pay by bank transfer</li>
            <li><PhoneCall size={20} aria-hidden /> We call you to confirm before we send it</li>
          </ul>
          <p className="mt-6 text-sm text-gray-500">Item code {product.code}</p>
        </div>
      </div>
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-5 text-2xl">More in {categoryName(product.category)}</h2>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  )
}
