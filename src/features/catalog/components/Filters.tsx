import { categories, products } from '../data/products'
import { priceBands } from '../lib/filterProducts'

interface Props {
  chosenCategories: string[]
  chosenBands: string[]
  onToggle: (key: 'category' | 'price', value: string) => void
}

export function Filters({ chosenCategories, chosenBands, onToggle }: Props) {
  return (
    <div className="space-y-6">
      <FilterGroup title="Category">
        {categories.map((c) => (
          <Checkbox key={c.slug} checked={chosenCategories.includes(c.slug)} onChange={() => onToggle('category', c.slug)}>
            {c.name} <span className="text-gray-500">({products.filter((p) => p.category === c.slug).length})</span>
          </Checkbox>
        ))}
      </FilterGroup>
      <FilterGroup title="Price">
        {priceBands.map((b) => (
          <Checkbox key={b.value} checked={chosenBands.includes(b.value)} onChange={() => onToggle('price', b.value)}>
            {b.label}
          </Checkbox>
        ))}
      </FilterGroup>
    </div>
  )
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="font-display text-lg font-extrabold">{title}</legend>
      {children}
    </fieldset>
  )
}

function Checkbox({ children, ...input }: { checked: boolean; onChange: () => void; children: React.ReactNode }) {
  return (
    <label className="flex min-h-10 cursor-pointer items-center gap-3 text-[0.95rem]">
      <input type="checkbox" className="size-5 shrink-0 accent-leaf" {...input} />
      <span>{children}</span>
    </label>
  )
}
