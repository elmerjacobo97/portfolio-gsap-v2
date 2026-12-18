import type { Locale } from '@/shared/i18n/config'
import type { Dictionary } from '@/shared/i18n/dictionary'
import {
  EmailButton,
  EmailHeading,
  EmailLayout,
  EmailParagraph,
  renderEmail,
} from '@/shared/components/email/email-layout'

export type ConfirmationEmailCopy = Dictionary['newsletter']['email']

export async function buildConfirmationEmail({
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
  return renderEmail(
    <EmailLayout
      locale={locale}
      eyebrow={`${brandName} / Blog`}
      preheader={copy.confirmBody}
      footer={copy.footer}
    >
      <EmailHeading>{copy.confirmHeading}</EmailHeading>
      <EmailParagraph>{copy.confirmBody}</EmailParagraph>
      <EmailButton href={confirmUrl}>{copy.confirmButton}</EmailButton>
      <EmailParagraph tone="dim" marginTop={28}>
        {copy.ignoreNote}
      </EmailParagraph>
    </EmailLayout>,
  )
}
