/** An error whose message is safe to show to the customer. */
export class HttpError extends Error {
  constructor(
    readonly status: number,
    message: string,
    /** Extra data the page needs to recover */
    readonly details: Record<string, unknown> = {},
  ) {
    super(message)
  }
}

export const json = (data: unknown, status = 200, headers: Record<string, string> = {}) =>
  Response.json(data, { status, headers: { 'Cache-Control': 'no-store', ...headers } })

export async function readBody(req: Request): Promise<Record<string, unknown>> {
  // Together these stop other websites submitting requests as our customer
  if (req.headers.get('sec-fetch-site') === 'cross-site') throw new HttpError(403, 'Request blocked.')
  if (!req.headers.get('content-type')?.includes('application/json')) {
    throw new HttpError(415, 'Expected JSON.')
  }
  const body: unknown = await req.json().catch(() => null)
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    throw new HttpError(400, 'Invalid request.')
  }
  return body as Record<string, unknown>
}

/** Reads a trimmed text field and checks its length. */
export function text(body: Record<string, unknown>, key: string, label: string, max: number, min = 1) {
  const raw = body[key]
  const value = typeof raw === 'string' ? raw.trim() : ''
  if (value.length < min) {
    throw new HttpError(400, min > 1 ? `${label} must be at least ${min} characters.` : `Please enter your ${label.toLowerCase()}.`)
  }
  if (value.length > max) throw new HttpError(400, `${label} is too long.`)
  return value
}

export function handler(fn: (req: Request) => Promise<Response>) {
  return async (req: Request) => {
    try {
      return await fn(req)
    } catch (error) {
      if (error instanceof HttpError) return json({ error: error.message, ...error.details }, error.status)
      console.error(error)
      return json({ error: 'Something went wrong on our side. Please try again.' }, 500)
    }
  }
}
