import 'server-only'

import { Resend } from 'resend'

import type { Locale } from '@/shared/i18n/config'
import {
  EMAIL_BODY_FONT_STACK,
  EMAIL_COLORS,
  emailHeading,
  emailLabel,
  escapeHtml,
  renderEmailLayout,
} from '@/shared/lib/email-layout'

/**
 * Tells the site owner that someone confirmed. Never throws: a failed notice
 * must not break the visitor's confirmation, which already succeeded.
 */
export async function notifyOwnerOfSubscriber({
  email,
  locale,
  totalConfirmed,
}: {
  email: string
  locale: Locale
  totalConfirmed?: number
}) {
  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.CONTACT_FROM_EMAIL
  const to = process.env.CONTACT_TO_EMAIL
  if (!apiKey || !from || !to) return

  const total =
    totalConfirmed === undefined
      ? ''
      : ` Ya son ${totalConfirmed} ${totalConfirmed === 1 ? 'suscriptor confirmado' : 'suscriptores confirmados'}.`

  const content = `${emailLabel('Nuevo suscriptor', '0 0 12px')}
    ${emailHeading(escapeHtml(email))}
    <p style="color:${EMAIL_COLORS.textSecondary};font-family:${EMAIL_BODY_FONT_STACK};font-size:16px;line-height:1.65;margin:16px 0 0">Confirmó su suscripción al blog (idioma: ${locale}).${total}</p>`

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from,
      to,
      subject: `Nuevo suscriptor — ${email}`,
      html: renderEmailLayout({
        locale,
        eyebrow: 'Elmer Jacobo / Newsletter',
        content,
        footer: 'Enviado desde elmerjacobo.dev',
      }),
      text: `Nuevo suscriptor: ${email} (${locale}).${total}`,
    })
    if (error) console.error('[newsletter] owner notice failed:', error)
  } catch (error) {
    console.error('[newsletter] owner notice failed:', error)
  }
}
