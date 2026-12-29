import type { CategorySlug, Product } from '../data/products'
import { ProductArt } from './ProductArt'

// Any photo saved as src/assets/products/<CODE>.jpg (or .png / .webp) is picked up automatically
const photos = Object.fromEntries(
  Object.entries(import.meta.glob<string>('/src/assets/products/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default', query: '?url' })).map(
    ([path, url]) => [path.split('/').pop()!.replace(/\.\w+$/, ''), url],
  ),
)

export const hasPhoto = (code: string) => code in photos

const tint: Record<CategorySlug, string> = {
  'kitchen-appliances': 'bg-marigold-soft',
  'kitchen-tools': 'bg-leaf-soft',
  'cleaning-bath': 'bg-[#e7f3f8]',
  'home-fixes': 'bg-[#f3f1ea]',
  'car-outdoor': 'bg-[#e9edf0]',
  'family-pets': 'bg-[#fdecf0]',
}

/** Decorative by default. Pass alt when the picture isn't next to the product's name. */
export function ProductImage({ product, alt = '' }: { product: Product; alt?: string }) {
  return (
    <div className={`aspect-square overflow-hidden rounded-xl ${tint[product.category]}`}>
      {hasPhoto(product.code) ? (
        <img src={photos[product.code]} alt={alt} loading="lazy" className="size-full object-cover" />
      ) : (
        <ProductArt code={product.code} />
      )}
    </div>
  )
}
