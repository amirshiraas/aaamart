export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly data: Record<string, unknown>,
  ) {
    super(message)
  }
}

export async function api<T>(path: string, body?: unknown): Promise<T> {
  let res: Response
  try {
    res = await fetch(`/api/${path}`, body === undefined ? undefined : {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
  } catch {
    throw new ApiError('Can’t connect. Check your internet and try again.', 0, {})
  }
  const data = await res.json().catch(() => null)
  if (!res.ok || data === null) {
    const fallback = res.status === 429 ? 'Too many tries. Please wait a minute and try again.' : 'Something went wrong. Please try again.'
    throw new ApiError(data?.error ?? fallback, res.status, data ?? {})
  }
  return data as T
}
