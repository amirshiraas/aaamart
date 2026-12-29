import { Link } from 'react-router'
import { categories } from '@/features/catalog/data/products'
import { activeSocials, store } from '@/shared/config/store'
import { Logo } from '@/shared/ui/Logo'

export function Footer() {
  const socials = activeSocials()
  return (
    <footer className="bg-leaf-dark text-white">
      <div className="page grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo onDark />
          <p className="mt-3 text-sm text-leaf-soft">{store.tagline}</p>
        </div>
        <FooterList title="Shop">
          {categories.map((c) => (
            <Link key={c.slug} to={`/shop?category=${c.slug}`}>{c.name}</Link>
          ))}
        </FooterList>
        <FooterList title="Your account">
          <Link to="/account">Account and orders</Link>
          <Link to="/basket">Basket</Link>
          <Link to="/offers">New customer offers</Link>
        </FooterList>
        {(socials.length > 0 || store.whatsapp) && (
          <FooterList title="Find us">
            {store.whatsapp && <a href={`https://wa.me/${store.whatsapp}`}>WhatsApp</a>}
            {socials.map(([name, url]) => (
              <a key={name} href={url} target="_blank" rel="noreferrer">{name}</a>
            ))}
          </FooterList>
        )}
      </div>
      <p className="page border-t border-white/15 py-4 text-sm text-leaf-soft">
        © {new Date().getFullYear()} {store.name}. Pay cash on delivery or by bank transfer.
      </p>
    </footer>
  )
}

function FooterList({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-lg text-marigold">{title}</h2>
      <div className="mt-1 flex flex-col items-start text-sm [&_a]:py-1.5 [&_a:hover]:underline">{children}</div>
    </div>
  )
}
