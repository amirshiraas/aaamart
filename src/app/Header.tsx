import { ShoppingBasket, UserRound } from 'lucide-react'
import { Link, NavLink, useSearchParams } from 'react-router'
import { useAuth } from '@/features/auth/AuthContext'
import { useCart } from '@/features/cart/CartContext'
import { SearchBox } from '@/features/catalog/components/SearchBox'
import { categories } from '@/features/catalog/data/products'
import { Logo } from '@/shared/ui/Logo'

export function Header() {
  const { count } = useCart()
  const { user } = useAuth()
  const [params] = useSearchParams()
  const current = params.getAll('category')

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white">
      <div className="page flex flex-wrap items-center gap-x-4 gap-y-3 py-3">
        <Link to="/" aria-label="AAA Mart home" className="rounded-lg">
          <Logo />
        </Link>
        <div className="order-last w-full md:order-none md:w-auto md:flex-1 md:px-6">
          <SearchBox />
        </div>
        <nav aria-label="Account and basket" className="ml-auto flex items-center gap-1">
          <Link to={user ? '/account' : '/login'} className="flex min-h-11 items-center gap-2 rounded-xl px-3 font-medium hover:bg-leaf-soft">
            <UserRound size={22} aria-hidden />
            <span className="max-w-28 truncate">{user ? user.name.split(' ')[0] : 'Log in'}</span>
          </Link>
          <Link to="/basket" className="flex min-h-11 items-center gap-2 rounded-xl bg-leaf px-3.5 font-semibold text-white hover:bg-leaf-dark">
            <ShoppingBasket size={22} aria-hidden />
            <span className="hidden sm:inline">Basket</span>
            <span className="min-w-6 rounded-full bg-marigold px-1.5 text-center text-sm leading-6 text-leaf-dark" aria-label={`${count} items in basket`}>
              {count}
            </span>
          </Link>
        </nav>
      </div>
      <nav aria-label="Categories" className="hidden border-t border-gray-100 md:block">
        <ul className="page flex gap-6 text-sm font-medium">
          {categories.map((c) => {
            const active = current.length === 1 && current[0] === c.slug
            return (
              <li key={c.slug}>
                <Link
                  to={`/shop?category=${c.slug}`}
                  aria-current={active ? 'page' : undefined}
                  className={`block border-b-3 py-2.5 hover:text-leaf ${active ? 'border-marigold text-leaf' : 'border-transparent'}`}
                >
                  {c.name}
                </Link>
              </li>
            )
          })}
          <li className="ml-auto">
            <NavLink to="/offers" className={({ isActive }) => `block border-b-3 py-2.5 text-spice hover:underline ${isActive ? 'border-marigold' : 'border-transparent'}`}>
              New customer offers
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  )
}
