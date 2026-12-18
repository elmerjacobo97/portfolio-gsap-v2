import type { Locale } from '@/shared/i18n/config'
import type { Dictionary } from '@/shared/i18n/dictionary'
import {
  EMAIL_BODY_FONT_STACK,
  EMAIL_COLORS,
  emailButton,
  emailHeading,
  emailLabel,
  escapeHtml,
  renderEmailLayout,
} from '@/shared/lib/email-layout'

export type PostEmailCopy = Dictionary['newsletter']['email']

export function buildPostEmail({
  locale,
  brandName,
  copy,
  post,
  unsubscribeUrl,
}: {
  locale: Locale
  brandName: string
  copy: PostEmailCopy
  post: { title: string; description: string; url: string }
  unsubscribeUrl: string
}) {
  const content = `${emailLabel(copy.newPostLabel, '0 0 12px')}
    ${emailHeading(escapeHtml(post.title))}
    <p style="color:${EMAIL_COLORS.textSecondary};font-family:${EMAIL_BODY_FONT_STACK};font-size:16px;line-height:1.65;margin:16px 0 0">${escapeHtml(post.description)}</p>
    <p style="margin:28px 0 0">${emailButton(post.url, copy.readPostButton)}</p>`

  const footer = `${copy.footer}<br><a href="${unsubscribeUrl}" style="color:${EMAIL_COLORS.textDim};text-decoration:underline">${copy.unsubscribeLink}</a>`

  return {
    html: renderEmailLayout({
      locale,
      eyebrow: `${brandName} / Blog`,
      content,
      footer,
    }),
    text: `${post.title}\n\n${post.description}\n\n${post.url}\n\n${copy.unsubscribeLink}: ${unsubscribeUrl}`,
  }
}
