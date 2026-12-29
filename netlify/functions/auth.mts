import type { Config } from '@netlify/functions'
import { authRouter } from '../../server/features/auth/auth.ts'
import { handler } from '../../server/shared/http.ts'

export default handler(async (req) => authRouter(req))

export const config: Config = {
  path: '/api/auth/:action',
  method: ['GET', 'POST'],
  // Slows down password guessing
  rateLimit: { aggregateBy: ['ip', 'domain'], windowSize: 60, windowLimit: 40 },
}
