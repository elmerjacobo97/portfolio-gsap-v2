import 'server-only'

import { Resend } from 'resend'

import type { Locale } from '@/shared/i18n/config'
import {
  EmailHeading,
  EmailLabel,
  EmailLayout,
  EmailParagraph,
  renderEmail,
} from '@/shared/components/email/email-layout'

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

  try {
    const { html, text } = await renderEmail(
      <EmailLayout
        locale={locale}
        eyebrow="Elmer Jacobo / Newsletter"
        footer="Enviado desde elmerjacobo.dev"
      >
        <EmailLabel marginBottom={12}>Nuevo suscriptor</EmailLabel>
        <EmailHeading>{email}</EmailHeading>
        <EmailParagraph>{`Confirmó su suscripción al blog (idioma: ${locale}).${total}`}</EmailParagraph>
      </EmailLayout>,
    )

    const { error } = await new Resend(apiKey).emails.send({
      from,
      to,
      subject: `Nuevo suscriptor — ${email}`,
      html,
      text,
    })
    if (error) console.error('[newsletter] owner notice failed:', error)
  } catch (error) {
    console.error('[newsletter] owner notice failed:', error)
  }
}
