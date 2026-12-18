import 'server-only'

import { createHash } from 'node:crypto'

import { createRateLimiter } from '@/shared/lib/rate-limit'
import { getSupabaseAdmin } from '@/shared/lib/supabase/admin'

type PersistentRateLimiterOptions = {
  /** Namespaces the counters so two limiters never share a key. */
  scope: string
  windowMs: number
  maxHits: number
}

/**
 * Rate limiter backed by Postgres (`consume_rate_limit`), so the count is
 * shared by every serverless instance. Keys are hashed before storage: IPs and
 * emails never sit in the table in clear text.
 *
 * If the database call fails the in-memory limiter takes over: a Supabase
 * outage degrades protection to a per-instance speed bump instead of taking
 * the forms down.
 */
export function createPersistentRateLimiter({
  scope,
  windowMs,
  maxHits,
}: PersistentRateLimiterOptions) {
  const fallback = createRateLimiter({ windowMs, maxHits })
  const windowSeconds = Math.ceil(windowMs / 1000)

  return async function rateLimit(key: string): Promise<{ ok: boolean }> {
    const hashedKey = createHash('sha256').update(`${scope}:${key}`).digest('hex')

    try {
      const { data, error } = await getSupabaseAdmin().rpc('consume_rate_limit', {
        p_key: hashedKey,
        p_window_seconds: windowSeconds,
        p_max_hits: maxHits,
      })
      if (error) throw error
      return { ok: data }
    } catch (error) {
      console.error(`[rate-limit:${scope}] falling back to memory:`, error)
      return fallback(key)
    }
  }
}
