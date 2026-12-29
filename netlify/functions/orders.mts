import type { Config } from '@netlify/functions'
import { ordersRouter } from '../../server/features/orders/orders.ts'
import { handler } from '../../server/shared/http.ts'

export default handler(ordersRouter)

export const config: Config = {
  path: '/api/orders',
  method: ['GET', 'POST'],
  rateLimit: { aggregateBy: ['ip', 'domain'], windowSize: 60, windowLimit: 15 },
}
