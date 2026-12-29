import { Link } from 'react-router'
import { useAuth } from '@/features/auth/AuthContext'
import { ProductArt } from '@/features/catalog/components/ProductArt'
import { store } from '@/shared/config/store'

export function Hero() {
  const { user } = useAuth()
  return (
    <section className="relative overflow-hidden bg-leaf text-white">
      {/* The circles come from the AAA Mart cover design */}
      <div aria-hidden className="absolute -top-64 -left-44 size-[38rem] rounded-full bg-leaf-mid" />
      <div aria-hidden className="absolute -right-40 -bottom-72 size-[42rem] rounded-full bg-leaf-mid" />
      <div className="page relative grid items-center gap-8 py-12 md:grid-cols-[1.1fr_1fr] md:py-16">
        <div>
          <h1 className="text-5xl leading-[0.95] sm:text-6xl">Handy things for home, sent to your door.</h1>
          <p className="mt-5 max-w-md text-lg text-leaf-soft">
            Kitchen gadgets, quick fixes and family finds, delivered island-wide. Pay cash when it arrives.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/shop" className="btn-gold">Shop all products</Link>
            {!user && (
              <Link to="/offers" className="btn border border-white/60 text-white hover:bg-white/10">
                Get {store.offers.newCustomerPercent}% off your first order
              </Link>
            )}
          </div>
        </div>
        <div aria-hidden className="mx-auto hidden w-full max-w-md grid-cols-2 gap-4 md:grid">
          {['AM-002', 'AM-019', 'AM-012', 'AM-028'].map((code, i) => (
            <div key={code} className={`aspect-square rounded-3xl ${i % 3 === 0 ? 'bg-marigold-soft' : 'bg-white'}`}>
              <ProductArt code={code} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
