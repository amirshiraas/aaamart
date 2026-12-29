import { getDatabase } from '@netlify/database'
import type pg from 'pg'

let pool: pg.Pool | undefined

/** Netlify Database sets NETLIFY_DB_URL by itself; DATABASE_URL is for your own Postgres. */
export function db(): pg.Pool {
  pool ??= getDatabase({
    connectionString: process.env.NETLIFY_DB_URL || process.env.DATABASE_URL || undefined,
  }).pool as pg.Pool
  return pool
}
