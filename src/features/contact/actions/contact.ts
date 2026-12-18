'use server'

import { headers } from 'next/headers'
import { Resend } from 'resend'
import { z } from 'zod'

import type { ContactState, ContactValues } from './contact-state'
import { defaultLocale, hasLocale, type Locale } from '@/shared/i18n/config'
import { getDictionary } from '@/shared/i18n/get-dictionary'
import { getClientIp } from '@/shared/lib/rate-limit'
import { verifyTurnstileToken } from '@/shared/lib/turnstile'
import { buildContactEmail } from '../utils/contact-email'
import { rateLimit } from '../utils/rate-limit'

const MIN_ELAPSED_MS = 3_000
const MAX_ELAPSED_MS = 2 * 60 * 60 * 1000

export async function submitContact(
  _prevState: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const rawLocale = String(formData.get('locale') ?? '')
  const locale: Locale = hasLocale(rawLocale) ? rawLocale : defaultLocale
  const dict = await getDictionary(locale)
  const messages = dict.contact.form.errors

  const values: ContactValues = {
    name: String(formData.get('name') ?? ''),
    email: String(formData.get('email') ?? ''),
    company: String(formData.get('company') ?? ''),
    scope: String(formData.get('scope') ?? ''),
    message: String(formData.get('message') ?? ''),
  }

  // 1. Honeypot. A filled hidden field means a bot. Return success and send
  //    nothing — a visible failure just teaches the bot to retry.
  if (String(formData.get('company_website') ?? '').length > 0) {
    return { ok: true }
  }

  // 2. Time trap. `mountedAt` is stamped by an effect when the form mounts,
  //    so a script that POSTs directly has no plausible value for it.
  const mountedAt = Number(formData.get('mountedAt') ?? 0)
  const elapsed = Date.now() - mountedAt
  if (!mountedAt || elapsed < MIN_ELAPSED_MS) {
    return { ok: false, formError: messages.tooFast, values }
  }
  if (elapsed > MAX_ELAPSED_MS) {
    return { ok: false, formError: messages.expired, values }
  }

  // 3. Per-IP rate limit. `headers()` is safe here: a Server Action is a
  //    separate POST endpoint, not a render path, so it cannot opt the
  //    statically generated page into dynamic rendering.
  const ip = getClientIp(await headers())
  if (!(await rateLimit(ip)).ok) {
    return { ok: false, formError: messages.rateLimit, values }
  }

  const schema = z.object({
    name: z.string().trim().min(2, messages.nameMin),
    email: z.email(messages.emailInvalid),
    company: z.string().trim().max(200).optional(),
    scope: z.string().trim().max(200).optional(),
    message: z.string().trim().min(20, messages.messageMin).max(5000),
  })

  const parsed = schema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    company: formData.get('company') ?? undefined,
    scope: formData.get('scope') ?? undefined,
    message: formData.get('message'),
  })

  if (!parsed.success) {
    const errors: ContactState['errors'] = {}
    for (const issue of parsed.error.issues) {
      const field = issue.path[0]
      if (field === 'name' || field === 'email' || field === 'message') {
        errors[field] ??= issue.message
      }
    }
    return { ok: false, errors, values }
  }

  // 4. Turnstile, after validation so a typo does not burn the single-use token.
  if (!(await verifyTurnstileToken(formData.get('cf-turnstile-response'), ip))) {
    return { ok: false, formError: messages.captcha, values }
  }

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL
  const from = process.env.CONTACT_FROM_EMAIL

  if (!apiKey || !to || !from) {
    console.error('[contact] Missing RESEND_API_KEY / CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL')
    return { ok: false, formError: dict.contact.form.errorGeneric, values }
  }

  const { name, email, company, scope, message } = parsed.data

  const { html, text } = await buildContactEmail({
    locale,
    name,
    email,
    company,
    scope,
    message,
  })

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from,
      to,
      replyTo: email,
      subject: `Nuevo contacto — ${name}`,
      html,
      text,
    })

    if (error) {
      console.error('[contact] Resend error:', error)
      return { ok: false, formError: dict.contact.form.errorGeneric, values }
    }
  } catch (err) {
    console.error('[contact] Send failed:', err)
    return { ok: false, formError: dict.contact.form.errorGeneric, values }
  }

  // Deliberately NO revalidatePath/updateTag — the page is statically
  // generated and must stay that way.
  return { ok: true }
}
