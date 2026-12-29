import type { Config } from '@netlify/functions'
import { claimFollow } from '../../server/features/offers/offers.ts'
import { handler } from '../../server/shared/http.ts'

export default handler(claimFollow)

export const config: Config = { path: '/api/offers/follow', method: 'POST' }
