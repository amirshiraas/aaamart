import type { Config } from '@netlify/functions'
import { resendUnsent } from '../../server/features/orders/orders.ts'

export default resendUnsent

// Every 15 minutes: emails any order whose first email failed
export const config: Config = { schedule: '*/15 * * * *' }
