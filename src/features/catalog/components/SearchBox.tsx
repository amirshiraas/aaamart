import { Search } from 'lucide-react'
import { useNavigate, useSearchParams } from 'react-router'

export function SearchBox() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const query = params.get('q') ?? ''

  return (
    <form
      role="search"
      className="relative"
      key={query}
      onSubmit={(event) => {
        event.preventDefault()
        const q = String(new FormData(event.currentTarget).get('q')).trim()
        navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop')
      }}
    >
      <input name="q" type="search" defaultValue={query} aria-label="Search products" placeholder="Search products" className="field bg-gray-50 pr-13" />
      <button aria-label="Search" className="absolute inset-y-0 right-0 grid w-12 place-items-center rounded-r-xl text-leaf hover:bg-leaf-soft">
        <Search size={20} />
      </button>
    </form>
  )
}
