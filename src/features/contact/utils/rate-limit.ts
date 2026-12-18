import 'server-only'

import { createRateLimiter } from '@/shared/lib/rate-limit'

const WINDOW_MS = 60 * 60 * 1000 // 1 hour
const MAX_HITS = 5

export const rateLimit = createRateLimiter({
  windowMs: WINDOW_MS,
  maxHits: MAX_HITS,
})
