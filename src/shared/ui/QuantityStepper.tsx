import { Minus, Plus, Trash2 } from 'lucide-react'
import { MAX_QUANTITY } from '@/features/checkout/lib/orderInput'

interface Props {
  name: string
  quantity: number
  onChange: (quantity: number) => void
}

export function QuantityStepper({ name, quantity, onChange }: Props) {
  const button = 'grid size-11 place-items-center rounded-xl text-leaf hover:bg-leaf-soft disabled:opacity-40'
  return (
    <div className="inline-flex items-center justify-between rounded-xl border border-leaf" role="group" aria-label={`Quantity of ${name}`}>
      <button type="button" className={button} onClick={() => onChange(quantity - 1)} aria-label={quantity === 1 ? `Remove ${name}` : 'One less'}>
        {quantity === 1 ? <Trash2 size={18} /> : <Minus size={18} />}
      </button>
      <span className="min-w-8 text-center font-semibold" aria-live="polite">{quantity}</span>
      <button type="button" className={button} onClick={() => onChange(quantity + 1)} disabled={quantity >= MAX_QUANTITY} aria-label="One more">
        <Plus size={18} />
      </button>
    </div>
  )
}
