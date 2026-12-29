import { isEmail } from '../../../src/features/checkout/lib/orderInput.ts'
import { db } from '../../shared/db.ts'
import { HttpError, json, readBody, text } from '../../shared/http.ts'
import { escapeHtml, sendMail } from '../../shared/mail.ts'
import { getEligibility } from '../offers/offers.ts'
import { hashPassword, hashToken, newToken, verifyPassword } from './crypto.ts'
import { currentUser, endSession, startSession } from './session.ts'

const readEmail = (body: Record<string, unknown>) => {
  const email = text(body, 'email', 'Email', 254).toLowerCase()
  if (!isEmail(email)) throw new HttpError(400, 'Please enter a valid email address.')
  return email
}

const readPassword = (body: Record<string, unknown>) => {
  // Not trimmed: spaces are allowed in passwords
  const password = typeof body.password === 'string' ? body.password : ''
  if (password.length < 8) throw new HttpError(400, 'Password must be at least 8 characters.')
  if (password.length > 200) throw new HttpError(400, 'Password is too long.')
  return password
}

async function register(req: Request) {
  const body = await readBody(req)
  const name = text(body, 'name', 'Name', 100)
  const email = readEmail(body)
  const passwordHash = await hashPassword(readPassword(body))
  const { rows } = await db().query<{ id: string }>(
    `INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3)
     ON CONFLICT (email) DO NOTHING RETURNING id`,
    [name, email, passwordHash],
  )
  if (!rows[0]) throw new HttpError(409, 'An account with this email already exists. Try logging in.')
  return json({ ok: true }, 201, await startSession(req, rows[0].id))
}

// Checked when the email is unknown, so both cases take the same time
const decoyHash = hashPassword(newToken())

async function login(req: Request) {
  const body = await readBody(req)
  const email = readEmail(body)
  const password = typeof body.password === 'string' ? body.password.slice(0, 200) : ''
  const { rows } = await db().query<{ id: string; password_hash: string }>(
    'SELECT id, password_hash FROM users WHERE email = $1',
    [email],
  )
  const matches = await verifyPassword(password, rows[0]?.password_hash ?? (await decoyHash))
  if (!rows[0] || !matches) throw new HttpError(401, 'Wrong email or password.')
  return json({ ok: true }, 200, await startSession(req, rows[0].id))
}

async function logout(req: Request) {
  await readBody(req)
  return json({ ok: true }, 200, await endSession(req))
}

async function me(req: Request) {
  const user = await currentUser(req)
  if (!user) return json({ user: null })
  return json({
    user: {
      name: user.name,
      email: user.email,
      followClaimed: user.follow_claimed_at !== null,
      eligibility: await getEligibility(user),
    },
  })
}

async function forgotPassword(req: Request) {
  const email = readEmail(await readBody(req))
  const { rows } = await db().query<{ id: string; name: string }>('SELECT id, name FROM users WHERE email = $1', [email])
  if (rows[0]) {
    const token = newToken()
    await db().query('DELETE FROM password_resets WHERE user_id = $1 OR expires_at < now()', [rows[0].id])
    await db().query(
      `INSERT INTO password_resets (token_hash, user_id, expires_at) VALUES ($1, $2, now() + interval '1 hour')`,
      [hashToken(token), rows[0].id],
    )
    // URL is set by Netlify to the site's main address
    const link = `${process.env.URL || new URL(req.url).origin}/reset-password#${token}`
    try {
      await sendMail({
        to: email,
        subject: 'Reset your AAA Mart password',
        text: `Hi ${rows[0].name},\n\nChoose a new password here (the link works for 1 hour):\n${link}\n\nIf you didn't ask for this, ignore this email.`,
        html: `<p>Hi ${escapeHtml(rows[0].name)},</p><p><a href="${link}">Choose a new password</a>. The link works for 1 hour.</p><p>If you didn't ask for this, ignore this email.</p>`,
      })
    } catch (error) {
      console.error('Password reset email failed', error)
    }
  }
  // Same answer either way, so nobody can test which emails have accounts
  return json({ ok: true })
}

async function resetPassword(req: Request) {
  const body = await readBody(req)
  const passwordHash = await hashPassword(readPassword(body))
  const token = typeof body.token === 'string' ? body.token : ''
  const { rows } = await db().query<{ user_id: string }>(
    'DELETE FROM password_resets WHERE token_hash = $1 AND expires_at > now() RETURNING user_id',
    [hashToken(token)],
  )
  if (!rows[0]) throw new HttpError(400, 'This link has expired. Please ask for a new one.')
  await db().query('UPDATE users SET password_hash = $2 WHERE id = $1', [rows[0].user_id, passwordHash])
  await db().query('DELETE FROM sessions WHERE user_id = $1', [rows[0].user_id])
  return json({ ok: true }, 200, await startSession(req, rows[0].user_id))
}

const routes: Record<string, (req: Request) => Promise<Response>> = {
  'POST register': register,
  'POST login': login,
  'POST logout': logout,
  'GET me': me,
  'POST forgot-password': forgotPassword,
  'POST reset-password': resetPassword,
}

export function authRouter(req: Request) {
  const action = new URL(req.url).pathname.split('/').pop()
  const route = routes[`${req.method} ${action}`]
  if (!route) throw new HttpError(404, 'Not found.')
  return route(req)
}
