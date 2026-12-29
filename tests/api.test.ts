import { NetlifyDB } from '@netlify/database-dev'
import { afterAll, beforeAll, beforeEach, expect, it, vi } from 'vitest'
import { store } from '../src/shared/config/store.ts'
import { db } from '../server/shared/db.ts'
import { handler } from '../server/shared/http.ts'
import { authRouter } from '../server/features/auth/auth.ts'
import { claimFollow } from '../server/features/offers/offers.ts'
import { ordersRouter, resendUnsent } from '../server/features/orders/orders.ts'

const sendMail = vi.hoisted(() => vi.fn())
vi.mock('nodemailer', () => ({ default: { createTransport: () => ({ sendMail }) } }))

const local = new NetlifyDB({ logger: () => {} })
beforeAll(async () => {
  process.env.NETLIFY_DB_URL = await local.start()
  process.env.GMAIL_USER = 'shop@example.com'
  process.env.GMAIL_APP_PASSWORD = 'test'
  await local.applyMigrations('./netlify/database/migrations')
})
afterAll(async () => {
  await db().end()
  await local.stop()
})
beforeEach(async () => {
  sendMail.mockReset().mockResolvedValue({})
  store.socials.Facebook = 'https://example.com/fb'
  await db().query('TRUNCATE users, sessions, password_resets, orders CASCADE')
})

const routers = { auth: handler(authRouter), orders: handler(ordersRouter), offers: handler(claimFollow) }

async function call(path: string, body?: object, cookie = '') {
  const res = await routers[path.split('/')[0] as keyof typeof routers](
    new Request(`https://shop.test/api/${path}`, {
      method: body ? 'POST' : 'GET',
      headers: { cookie, ...(body && { 'Content-Type': 'application/json' }) },
      body: body && JSON.stringify(body),
    }),
  )
  return { status: res.status, data: await res.json(), cookie: res.headers.get('set-cookie')?.split(';')[0] ?? '' }
}

const register = async (email = 'nimal@example.com') =>
  (await call('auth/register', { name: 'Nimal', email, password: 'long-enough' })).cookie

const order = (over: object = {}) => ({
  requestId: crypto.randomUUID(), name: 'Nimal', phone: '077 123 4567', email: '', address: '12 Galle Road', city: 'Colombo',
  notes: '', payment: 'cod', items: [{ code: 'AM-001', quantity: 2 }], expectedTotal: 1100, ...over,
})

it('takes a guest order at full price and emails the shop', async () => {
  const res = await call('orders', order({ name: '<b>Nimal</b>' }))
  expect(res.status).toBe(201)
  expect(res.data.order.totals.total).toBe(1100)
  const mail = sendMail.mock.calls[0][0]
  expect(mail.to).toBe('shop@example.com')
  expect(mail.subject).toContain(res.data.order.orderNo)
  expect(mail.text).toContain('0771234567')
  expect(mail.html).not.toContain('<b>Nimal</b>')
})

it('gives 15% once per account', async () => {
  const cookie = await register()
  expect((await call('orders', order({ expectedTotal: 935 }), cookie)).status).toBe(201)
  const again = await call('orders', order({ expectedTotal: 935 }), cookie)
  expect(again.status).toBe(409)
  expect(again.data.eligibility.newCustomer).toBe(false)
  expect((await call('orders', order(), cookie)).status).toBe(201)
})

it('gives 30% after following, and tells the shop to check', async () => {
  const cookie = await register()
  expect((await call('offers/follow', { handle: '@nimal' }, cookie)).status).toBe(200)
  const res = await call('orders', order({ expectedTotal: 770 }), cookie)
  expect(res.data.order.totals).toMatchObject({ newCustomerDiscount: 165, followDiscount: 165, total: 770 })
  expect(sendMail.mock.calls[0][0].text).toContain('follow all our pages as "@nimal"')
})

it('refuses the discount to a second account with the same phone', async () => {
  await call('orders', order({ expectedTotal: 935 }), await register('a@example.com'))
  const res = await call('orders', order({ phone: '+94771234567', expectedTotal: 935 }), await register('b@example.com'))
  expect(res.status).toBe(409)
})

it('gives only one discount when two orders arrive at once', async () => {
  const cookie = await register()
  const results = await Promise.all([1, 2].map(() => call('orders', order({ expectedTotal: 935 }), cookie)))
  expect(results.map((r) => r.status).sort()).toEqual([201, 409])
})

it('does not duplicate a repeated checkout', async () => {
  const cookie = await register()
  const same = order({ expectedTotal: 935 })
  const [a, b] = [await call('orders', same, cookie), await call('orders', same, cookie)]
  expect(b.data.order.orderNo).toBe(a.data.order.orderNo)
  expect(sendMail).toHaveBeenCalledTimes(1)
})

it('ignores prices from the browser and rejects bad baskets', async () => {
  expect((await call('orders', order({ items: [{ code: 'AM-021', quantity: 1, price: 1 }], expectedTotal: 1 }))).status).toBe(409)
  for (const items of [[], [{ code: 'NOPE', quantity: 1 }], [{ code: 'AM-001', quantity: -1 }], [{ code: 'AM-001', quantity: 21 }], [null]]) {
    expect((await call('orders', order({ items }))).status).toBe(400)
  }
})

it('keeps the order when email fails, then sends it later', async () => {
  vi.spyOn(console, 'error').mockImplementationOnce(() => {})
  sendMail.mockRejectedValueOnce(new Error('offline'))
  expect((await call('orders', order())).status).toBe(201)
  await db().query(`UPDATE orders SET created_at = now() - interval '5 minutes'`)
  await resendUnsent()
  await resendUnsent()
  expect(sendMail).toHaveBeenCalledTimes(2)
})

it('logs in, out, and rejects wrong passwords', async () => {
  await register()
  expect((await call('auth/login', { email: 'nimal@example.com', password: 'wrong-pass' })).status).toBe(401)
  expect((await call('auth/login', { email: 'nobody@example.com', password: 'wrong-pass' })).status).toBe(401)
  const { cookie } = await call('auth/login', { email: 'NIMAL@example.com', password: 'long-enough' })
  expect((await call('auth/me', undefined, cookie)).data.user.name).toBe('Nimal')
  await call('auth/logout', {}, cookie)
  expect((await call('auth/me', undefined, cookie)).data.user).toBeNull()
})

it('resets a password once, ending old sessions', async () => {
  const old = await register()
  await call('auth/forgot-password', { email: 'nimal@example.com' })
  const token = sendMail.mock.calls[0][0].text.match(/#(\S+)/)[1]
  expect((await call('auth/reset-password', { token, password: 'brand-new-one' })).status).toBe(200)
  expect((await call('auth/reset-password', { token, password: 'brand-new-two' })).status).toBe(400)
  expect((await call('auth/me', undefined, old)).data.user).toBeNull()
  expect((await call('auth/login', { email: 'nimal@example.com', password: 'brand-new-one' })).status).toBe(200)
})

it('shows customers only their own orders', async () => {
  await call('orders', order())
  expect((await call('orders')).status).toBe(401)
  expect((await call('orders', undefined, await register())).data.orders).toEqual([])
})
