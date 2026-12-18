import 'server-only'

const SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'
const SITEVERIFY_TIMEOUT_MS = 5_000
// Cloudflare caps tokens at 2048 characters.
const MAX_TOKEN_LENGTH = 2048

/**
 * Verifies the `cf-turnstile-response` token a form posted.
 *
 * Fails closed in production when the secret is missing, so a forgotten env
 * var cannot silently switch the protection off. Outside production a missing
 * secret skips the check, which keeps local development working without keys.
 */
export async function verifyTurnstileToken(
  token: FormDataEntryValue | null,
  remoteIp: string,
): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) {
    if (process.env.NODE_ENV === 'production') {
      console.error('[turnstile] Missing TURNSTILE_SECRET_KEY')
      return false
    }
    return true
  }

  if (typeof token !== 'string' || !token || token.length > MAX_TOKEN_LENGTH) {
    return false
  }

  const body = new URLSearchParams({ secret, response: token })
  if (remoteIp !== 'unknown') body.set('remoteip', remoteIp)

  try {
    const response = await fetch(SITEVERIFY_URL, {
      method: 'POST',
      body,
      signal: AbortSignal.timeout(SITEVERIFY_TIMEOUT_MS),
    })
    const result: { success?: boolean } = await response.json()
    return result.success === true
  } catch (error) {
    console.error('[turnstile] siteverify failed:', error)
    return false
  }
}
