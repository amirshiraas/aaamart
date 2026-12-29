import { Link } from 'react-router'
import { useTitle } from '@/shared/lib/useTitle'
import { EmptyState } from '@/shared/ui/EmptyState'

export function NotFoundPage({ what = 'page' }: { what?: string }) {
  useTitle('Not found')
  return (
    <EmptyState title={`We can’t find that ${what}`} text="It may have moved, or the link may be wrong.">
      <Link to="/shop" className="btn-primary">See all products</Link>
    </EmptyState>
  )
}
