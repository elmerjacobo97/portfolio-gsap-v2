const HOUR_MS = 60 * 60 * 1000

/** Per-IP stops form spam; per-email stops using the form to flood someone's inbox. */
export const NEWSLETTER_LIMITS = {
  perIp: { windowMs: HOUR_MS, maxHits: 5 },
  perEmail: { windowMs: HOUR_MS, maxHits: 3 },
} as const

/** Time trap: a script that POSTs directly has no plausible `mountedAt`. */
export const NEWSLETTER_FORM_TIMING = {
  minElapsedMs: 2_000,
  maxElapsedMs: 2 * HOUR_MS,
} as const
