import { findProduct } from '../../../src/features/catalog/data/products.ts'
import { isEmail, MAX_QUANTITY, normalisePhone, paymentMethods, type PaymentMethod } from '../../../src/features/checkout/lib/orderInput.ts'
import { calculateTotals, type Eligibility } from '../../../src/features/checkout/lib/pricing.ts'
import { db } from '../../shared/db.ts'
import { HttpError, json, readBody, text } from '../../shared/http.ts'
import { sendMail } from '../../shared/mail.ts'
import { currentUser, requireUser, type SessionUser } from '../auth/session.ts'
import { getEligibility } from '../offers/offers.ts'
import { orderEmail, type OrderLine, type OrderRow } from './orderEmail.ts'

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i

/** Names and prices come from our own product list, never from the browser. */
function readItems(raw: unknown): OrderLine[] {
  if (!Array.isArray(raw) || raw.length === 0) throw new HttpError(400, 'Your basket is empty.')
  const quantities = new Map<string, number>()
  for (const item of raw as { code?: unknown; quantity?: unknown }[]) {
    const quantity = Number(item?.quantity)
    if (typeof item?.code !== 'string' || !Number.isInteger(quantity) || quantity < 1) {
      throw new HttpError(400, 'Something in your basket isn’t right. Please check it.')
    }
    quantities.set(item.code, (quantities.get(item.code) ?? 0) + quantity)
  }
  return [...quantities].map(([code, quantity]) => {
    const product = findProduct(code)
    if (!product) throw new HttpError(400, 'An item in your basket is no longer available. Please remove it.')
    if (quantity > MAX_QUANTITY) throw new HttpError(400, `You can order up to ${MAX_QUANTITY} of each item.`)
    return { code, name: product.name, price: product.price, quantity }
  })
}

function readOrder(body: Record<string, unknown>) {
  const phone = normalisePhone(text(body, 'phone', 'Phone number', 30))
  if (!phone) throw new HttpError(400, 'Please enter a valid Sri Lankan phone number, e.g. 077 123 4567.')
  const email = text(body, 'email', 'Email', 254, 0)
  if (email && !isEmail(email)) throw new HttpError(400, 'Please enter a valid email address.')
  if (typeof body.payment !== 'string' || !Object.hasOwn(paymentMethods, body.payment)) {
    throw new HttpError(400, 'Please choose how you want to pay.')
  }
  if (typeof body.requestId !== 'string' || !UUID.test(body.requestId)) throw new HttpError(400, 'Invalid request.')
  return {
    requestId: body.requestId,
    name: text(body, 'name', 'Name', 100),
    phone,
    email,
    address: text(body, 'address', 'Address', 300, 5),
    city: text(body, 'city', 'City', 80),
    notes: text(body, 'notes', 'Notes', 500, 0),
    payment: body.payment as PaymentMethod,
    items: readItems(body.items),
    /** The total the customer saw when they pressed the button */
    expectedTotal: Number(body.expectedTotal),
  }
}

type NewOrder = ReturnType<typeof readOrder>

const findByRequest = async (requestId: string) =>
  (await db().query<OrderRow>('SELECT * FROM orders WHERE request_id = $1', [requestId])).rows[0]

async function insertOrder(order: NewOrder, user: SessionUser | null, eligibility: Eligibility) {
  const { rows } = await db().query<OrderRow>(
    `INSERT INTO orders (request_id, user_id, name, phone, email, address, city, notes, payment, items, totals,
                         used_new_customer_offer, social_handle)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13) RETURNING *`,
    [
      order.requestId, user?.id ?? null, order.name, order.phone, order.email, order.address, order.city, order.notes,
      order.payment, JSON.stringify(order.items), JSON.stringify(calculateTotals(order.items, eligibility)),
      eligibility.newCustomer, eligibility.followBonus ? user!.social_handle : null,
    ],
  )
  return rows[0]
}

const isUniqueViolation = (error: unknown) => (error as { code?: string })?.code === '23505'

/** Never place an order for a different amount than the customer agreed to. */
async function assertTotalUnchanged(input: NewOrder, user: SessionUser | null) {
  const eligibility = await getEligibility(user, input.phone)
  if (calculateTotals(input.items, eligibility).total !== input.expectedTotal) {
    throw new HttpError(
      409,
      user && !eligibility.newCustomer
        ? 'The new customer discount has already been used with this account or phone number. We’ve updated your total. Please check it and place your order again.'
        : 'Your total has changed. Please check it and place your order again.',
      { eligibility },
    )
  }
  return eligibility
}

async function createOrder(req: Request) {
  const input = readOrder(await readBody(req))
  // The same checkout can arrive twice, e.g. a retry on a bad connection
  let order = await findByRequest(input.requestId)

  if (!order) {
    const user = await currentUser(req)
    const eligibility = await assertTotalUnchanged(input, user)
    try {
      order = await insertOrder(input, user, eligibility)
      await notifyShop(order)
    } catch (error) {
      if (!isUniqueViolation(error)) throw error
      // Two orders at the same moment: the database accepted the other one first
      order = await findByRequest(input.requestId)
      if (!order) {
        await assertTotalUnchanged(input, user)
        throw error
      }
    }
  }

  return json(
    {
      order: publicOrder(order),
      bankDetails: order.payment === 'bank' ? (process.env.BANK_DETAILS ?? '').replaceAll('\\n', '\n') : '',
    },
    201,
  )
}

/** A failed email never loses an order: it's saved already, and resendUnsent() tries again. */
async function notifyShop(order: OrderRow) {
  try {
    const to = process.env.ORDER_NOTIFY_EMAIL || process.env.GMAIL_USER || ''
    await sendMail(orderEmail(order, to))
    await db().query('UPDATE orders SET emailed_at = now() WHERE id = $1', [order.id])
  } catch (error) {
    console.error(`Order ${order.order_no} is saved, but its email failed`, error)
  }
}

/** Run on a schedule. Skips the last 2 minutes, which may still be sending. */
export async function resendUnsent() {
  const { rows } = await db().query<OrderRow>(
    `SELECT * FROM orders WHERE emailed_at IS NULL AND created_at < now() - interval '2 minutes'
     ORDER BY created_at LIMIT 5`,
  )
  await Promise.all(rows.map(notifyShop))
}

const publicOrder = (o: OrderRow) => ({
  orderNo: o.order_no,
  createdAt: o.created_at,
  payment: o.payment,
  items: o.items,
  totals: o.totals,
})

async function listOrders(req: Request) {
  const user = await requireUser(req)
  const { rows } = await db().query<OrderRow>(
    'SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC LIMIT 50',
    [user.id],
  )
  return json({ orders: rows.map(publicOrder) })
}

export const ordersRouter = (req: Request) => (req.method === 'POST' ? createOrder(req) : listOrders(req))
