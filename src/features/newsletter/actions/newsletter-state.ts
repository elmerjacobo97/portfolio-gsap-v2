/**
 * Kept OUT of `newsletter.ts`: a `'use server'` module may only export async
 * functions, so shared types and initial states live here.
 */
export type SubscribeState = {
  ok: boolean
  error?: string
  /** Echoed back: React 19 resets an uncontrolled form once its action completes. */
  email?: string
}

export const initialSubscribeState: SubscribeState = { ok: false }

export type TokenActionState = {
  status: 'idle' | 'done' | 'invalid' | 'error'
}

export const initialTokenActionState: TokenActionState = { status: 'idle' }
