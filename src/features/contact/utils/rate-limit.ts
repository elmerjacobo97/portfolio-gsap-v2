import 'server-only'

import { createPersistentRateLimiter } from '@/shared/lib/persistent-rate-limit'

const WINDOW_MS = 60 * 60 * 1000 // 1 hour
const MAX_HITS = 5

export const rateLimit = createPersistentRateLimiter({
  scope: 'contact:ip',
  windowMs: WINDOW_MS,
  maxHits: MAX_HITS,
})
