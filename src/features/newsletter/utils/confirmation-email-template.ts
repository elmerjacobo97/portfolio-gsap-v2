import type { Locale } from '@/shared/i18n/config'
import type { Dictionary } from '@/shared/i18n/dictionary'
import {
  EMAIL_BODY_FONT_STACK,
  EMAIL_COLORS,
  emailButton,
  emailHeading,
  renderEmailLayout,
} from '@/shared/lib/email-layout'

export type ConfirmationEmailCopy = Dictionary['newsletter']['email']

export function buildConfirmationEmailHtml({
  locale,
  brandName,
  copy,
  confirmUrl,
}: {
  locale: Locale
  brandName: string
  copy: ConfirmationEmailCopy
  confirmUrl: string
}) {
  const content = `${emailHeading(copy.confirmHeading)}
    <p style="color:${EMAIL_COLORS.textSecondary};font-family:${EMAIL_BODY_FONT_STACK};font-size:16px;line-height:1.65;margin:16px 0 0">${copy.confirmBody}</p>
    <p style="margin:28px 0 0">${emailButton(confirmUrl, copy.confirmButton)}</p>
    <p style="color:${EMAIL_COLORS.textDim};font-family:${EMAIL_BODY_FONT_STACK};font-size:13px;line-height:1.5;margin:28px 0 0">${copy.ignoreNote}</p>`

  return renderEmailLayout({
    locale,
    eyebrow: `${brandName} / Blog`,
    content,
    footer: copy.footer,
  })
}
