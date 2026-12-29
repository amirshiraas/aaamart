import { ShoppingBasket } from 'lucide-react'
import type { Product } from '@/features/catalog/data/products'
import { QuantityStepper } from '@/shared/ui/QuantityStepper'
import { useCart } from '../CartContext'

/** An "Add" button that becomes a quantity control once the item is in the basket. */
export function AddToBasket({ product }: { product: Product }) {
  const { quantityOf, setQuantity } = useCart()
  const quantity = quantityOf(product.code)

  if (quantity > 0) {
    return <QuantityStepper name={product.name} quantity={quantity} onChange={(q) => setQuantity(product.code, q)} />
  }
  return (
    <button type="button" className="btn-primary px-3" onClick={() => setQuantity(product.code, 1)} aria-label={`Add ${product.name} to basket`}>
      <ShoppingBasket size={18} aria-hidden /> Add to basket
    </button>
  )
}
