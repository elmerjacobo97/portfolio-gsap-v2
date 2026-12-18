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

/**
 * Daily broadcast of new articles. A post is mailed only while it is younger
 * than `maxPostAgeDays`, so the first run after deploy cannot flood subscribers
 * with the back catalogue. `batchSize` is Resend's batch API cap.
 */
export const NEWSLETTER_BROADCAST = {
  maxPostAgeDays: 7,
  batchSize: 100,
  batchDelayMs: 250,
} as const
