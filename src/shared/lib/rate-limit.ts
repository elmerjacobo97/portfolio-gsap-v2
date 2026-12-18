import 'server-only'

type RateLimiterOptions = {
  windowMs: number
  maxHits: number
}

/**
 * In-memory sliding window, one independent counter set per limiter.
 *
 * HONEST LIMITATION: on serverless this Map lives per instance, so a
 * determined sender hitting different instances gets more than `maxHits`. It is
 * a speed bump, not a wall. If this ever needs to be a wall, swap in
 * @upstash/ratelimit; do not add that dependency (and its external service)
 * for a portfolio.
 */
export function createRateLimiter({ windowMs, maxHits }: RateLimiterOptions) {
  const hits = new Map<string, number[]>()

  return function rateLimit(key: string): { ok: boolean } {
    const now = Date.now()
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs)

    if (recent.length >= maxHits) {
      hits.set(key, recent)
      return { ok: false }
    }

    recent.push(now)
    hits.set(key, recent)

    // Opportunistic cleanup so the Map cannot grow without bound.
    if (hits.size > 5000) {
      for (const [k, times] of hits) {
        if (times.every((t) => now - t >= windowMs)) hits.delete(k)
      }
    }

    return { ok: true }
  }
}

/** Platform-set headers first: `x-forwarded-for` can be client-supplied. */
export function getClientIp(requestHeaders: Headers): string {
  return (
    requestHeaders.get('x-vercel-forwarded-for') ??
    requestHeaders.get('x-real-ip') ??
    requestHeaders.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    'unknown'
  )
}
