import 'server-only'

import { Resend } from 'resend'

import {
  buildConfirmationEmail,
  type ConfirmationEmailCopy,
} from './confirmation-email-template'
import type { Locale } from '@/shared/i18n/config'
import { site } from '@/shared/lib/site'

export async function sendConfirmationEmail({
  to,
  locale,
  confirmToken,
  copy,
}: {
  to: string
  locale: Locale
  confirmToken: string
  copy: ConfirmationEmailCopy
}) {
  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.CONTACT_FROM_EMAIL
  if (!apiKey || !from) {
    throw new Error('Missing RESEND_API_KEY / CONTACT_FROM_EMAIL')
  }

  const confirmUrl = new URL(
    `/${locale}/newsletter/confirm?token=${confirmToken}`,
    site.url,
  ).toString()

  const { html, text } = await buildConfirmationEmail({
    locale,
    brandName: site.shortName,
    copy,
    confirmUrl,
  })

  const { error } = await new Resend(apiKey).emails.send({
    from,
    to,
    subject: copy.confirmSubject,
    html,
    text,
  })
  if (error) throw new Error(`Resend: ${error.message}`)
}
