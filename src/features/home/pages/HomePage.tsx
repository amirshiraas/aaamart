import { Link } from 'react-router'
import { ProductGrid } from '@/features/catalog/components/ProductCard'
import { products } from '@/features/catalog/data/products'
import { useTitle } from '@/shared/lib/useTitle'
import { CategoryTiles } from '../components/CategoryTiles'
import { Hero } from '../components/Hero'

const steps = [
  ['Fill your basket', 'Check out with your name, phone number and address.'],
  ['We call you', 'We confirm your order and delivery before sending anything.'],
  ['Pay your way', 'Cash when it arrives, or by bank transfer.'],
]

export function HomePage() {
  useTitle()
  return (
    <>
      <Hero />
      <CategoryTiles />
      <section className="page mt-16">
        <div className="mb-5 flex items-end justify-between gap-4">
          <h2 className="text-3xl">Our picks</h2>
          <Link to="/shop" className="link shrink-0 py-2">See all {products.length}</Link>
        </div>
        <ProductGrid products={products.filter((p) => p.featured).slice(0, 8)} />
      </section>
      <section className="mt-16 bg-leaf-soft py-12">
        <div className="page">
          <h2 className="text-3xl">How ordering works</h2>
          <ol className="mt-6 grid gap-8 md:grid-cols-3">
            {steps.map(([title, text], i) => (
              <li key={title} className="flex gap-4">
                <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-marigold font-display text-xl font-extrabold text-leaf-dark">{i + 1}</span>
                <div>
                  <h3 className="text-xl">{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
