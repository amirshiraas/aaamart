import { db } from '../../shared/db.ts'
import { HttpError } from '../../shared/http.ts'
import { hashToken, newToken } from './crypto.ts'

const COOKIE = 'aaa_session'
const DAYS = 30

export interface SessionUser {
  id: string
  name: string
  email: string
  social_handle: string | null
  follow_claimed_at: Date | null
}

const cookie = (req: Request, value: string, maxAge: number) => {
  const secure = new URL(req.url).protocol === 'https:' ? '; Secure' : ''
  return `${COOKIE}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`
}

const readToken = (req: Request) =>
  req.headers.get('cookie')?.match(new RegExp(`(?:^|;\\s*)${COOKIE}=([^;]+)`))?.[1]

export async function startSession(req: Request, userId: string) {
  const token = newToken()
  await db().query('DELETE FROM sessions WHERE expires_at < now()')
  await db().query(
    `INSERT INTO sessions (token_hash, user_id, expires_at) VALUES ($1, $2, now() + make_interval(days => $3))`,
    [hashToken(token), userId, DAYS],
  )
  return { 'Set-Cookie': cookie(req, token, DAYS * 86400) }
}

export async function endSession(req: Request) {
  const token = readToken(req)
  if (token) await db().query('DELETE FROM sessions WHERE token_hash = $1', [hashToken(token)])
  return { 'Set-Cookie': cookie(req, '', 0) }
}

export async function currentUser(req: Request): Promise<SessionUser | null> {
  const token = readToken(req)
  if (!token) return null
  const { rows } = await db().query<SessionUser>(
    `SELECT u.id, u.name, u.email, u.social_handle, u.follow_claimed_at
     FROM sessions s JOIN users u ON u.id = s.user_id
     WHERE s.token_hash = $1 AND s.expires_at > now()`,
    [hashToken(token)],
  )
  return rows[0] ?? null
}

export async function requireUser(req: Request) {
  const user = await currentUser(req)
  if (!user) throw new HttpError(401, 'Please log in first.')
  return user
}
