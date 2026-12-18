'use server'

import { headers } from 'next/headers'
import { z } from 'zod'

import type { SubscribeState, TokenActionState } from './newsletter-state'
import { defaultLocale, hasLocale, type Locale } from '@/shared/i18n/config'
import { getDictionary } from '@/shared/i18n/get-dictionary'
import { createPersistentRateLimiter } from '@/shared/lib/persistent-rate-limit'
import { getClientIp } from '@/shared/lib/rate-limit'
import { verifyTurnstileToken } from '@/shared/lib/turnstile'
import {
  NEWSLETTER_FORM_TIMING,
  NEWSLETTER_LIMITS,
} from '../data/newsletter'
import {
  confirmByToken,
  countConfirmedSubscribers,
  requestSubscription,
  unsubscribeByToken,
} from '../services/subscribers'
import { sendConfirmationEmail } from '../utils/confirmation-email'
import { notifyOwnerOfSubscriber } from '../utils/new-subscriber-email'

const ipRateLimit = createPersistentRateLimiter({
  scope: 'newsletter:ip',
  ...NEWSLETTER_LIMITS.perIp,
})
const emailRateLimit = createPersistentRateLimiter({
  scope: 'newsletter:email',
  ...NEWSLETTER_LIMITS.perEmail,
})

const tokenSchema = z.uuid()

export async function subscribeToNewsletter(
  _prevState: SubscribeState,
  formData: FormData,
): Promise<SubscribeState> {
  const rawLocale = String(formData.get('locale') ?? '')
  const locale: Locale = hasLocale(rawLocale) ? rawLocale : defaultLocale
  const dict = await getDictionary(locale)
  const messages = dict.newsletter.errors
  const email = String(formData.get('email') ?? '').trim().toLowerCase()

  // Honeypot: a filled hidden field means a bot, so answer "success" and do nothing.
  if (String(formData.get('company_website') ?? '').length > 0) {
    return { ok: true }
  }

  const mountedAt = Number(formData.get('mountedAt') ?? 0)
  const elapsed = Date.now() - mountedAt
  if (!mountedAt || elapsed < NEWSLETTER_FORM_TIMING.minElapsedMs) {
    return { ok: false, error: messages.tooFast, email }
  }
  if (elapsed > NEWSLETTER_FORM_TIMING.maxElapsedMs) {
    return { ok: false, error: messages.expired, email }
  }

  const ip = getClientIp(await headers())
  if (!(await ipRateLimit(ip)).ok) {
    return { ok: false, error: messages.rateLimit, email }
  }

  const parsed = z.email(messages.emailInvalid).max(254).safeParse(email)
  if (!parsed.success) {
    return { ok: false, error: messages.emailInvalid, email }
  }

  if (!(await verifyTurnstileToken(formData.get('cf-turnstile-response'), ip))) {
    return { ok: false, error: messages.captcha, email }
  }

  // Over the per-email budget: look successful, send nothing.
  if (!(await emailRateLimit(parsed.data)).ok) return { ok: true }

  try {
    const pending = await requestSubscription(parsed.data, locale)
    if (pending) {
      await sendConfirmationEmail({
        to: parsed.data,
        locale,
        confirmToken: pending.confirmToken,
        copy: dict.newsletter.email,
      })
    }
  } catch (error) {
    console.error('[newsletter] subscribe failed:', error)
    return { ok: false, error: messages.generic, email }
  }

  return { ok: true }
}

async function runTokenAction(
  formData: FormData,
  action: (token: string) => Promise<'done' | 'invalid'>,
): Promise<TokenActionState> {
  const token = tokenSchema.safeParse(formData.get('token'))
  if (!token.success) return { status: 'invalid' }

  try {
    return { status: await action(token.data) }
  } catch (error) {
    console.error('[newsletter] token action failed:', error)
    return { status: 'error' }
  }
}

export async function confirmSubscription(
  _prevState: TokenActionState,
  formData: FormData,
): Promise<TokenActionState> {
  return runTokenAction(formData, async (token) => {
    const { status, newlyConfirmed } = await confirmByToken(token)
    if (newlyConfirmed) {
      await notifyOwnerOfSubscriber({
        ...newlyConfirmed,
        totalConfirmed: await countConfirmedSubscribers().catch(() => undefined),
      })
    }
    return status
  })
}

export async function unsubscribeFromNewsletter(
  _prevState: TokenActionState,
  formData: FormData,
): Promise<TokenActionState> {
  return runTokenAction(formData, unsubscribeByToken)
}
