import type { Locale } from '@/shared/i18n/config'
import type { Dictionary } from '@/shared/i18n/dictionary'

export type ConfirmationEmailCopy = Dictionary['newsletter']['email']

// Mirrors the site's light theme tokens (html.light in globals.css). Email
// clients cannot load Geist Pixel, so headings fall back to a bold uppercase
// system stack with the same wide tracking.
const COLORS = {
  canvas: '#f3f0e8',
  card: '#e8e4da',
  rule: '#d5d1c5',
  text: '#0a0a09',
  textSecondary: '#26251f',
  textDim: '#57554e',
} as const

const FONT_STACK = `ui-monospace,'SF Mono',Menlo,Consolas,monospace`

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
  return `<!doctype html>
<html lang="${locale}">
  <head>
    <meta charset="utf-8">
    <meta name="color-scheme" content="light">
    <meta name="supported-color-schemes" content="light">
  </head>
  <body style="margin:0;padding:0;background:${COLORS.canvas};color:${COLORS.text}">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:${COLORS.canvas};margin:0;padding:0;width:100%">
      <tr>
        <td style="padding:40px 16px">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:0 auto;max-width:560px;width:100%">
            <tr>
              <td style="padding:0 4px 16px;color:${COLORS.textDim};font-family:${FONT_STACK};font-size:12px;letter-spacing:2px;text-transform:uppercase">${brandName} / Blog</td>
            </tr>
            <tr>
              <td style="background:${COLORS.card};border:1px solid ${COLORS.rule};border-radius:16px;padding:36px 32px">
                <h1 style="color:${COLORS.text};font-family:Arial,Helvetica,sans-serif;font-size:26px;font-weight:800;letter-spacing:0.5px;line-height:1.15;margin:0;text-transform:uppercase">${copy.confirmHeading}</h1>
                <p style="color:${COLORS.textSecondary};font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.65;margin:16px 0 0">${copy.confirmBody}</p>
                <p style="margin:28px 0 0">
                  <a href="${confirmUrl}" style="background:${COLORS.text};border-radius:8px;color:${COLORS.canvas};display:inline-block;font-family:${FONT_STACK};font-size:13px;letter-spacing:1.5px;padding:15px 28px;text-decoration:none;text-transform:uppercase">${copy.confirmButton}</a>
                </p>
                <p style="color:${COLORS.textDim};font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.5;margin:28px 0 0">${copy.ignoreNote}</p>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 4px 0;color:${COLORS.textDim};font-family:${FONT_STACK};font-size:11px;letter-spacing:1.5px;line-height:1.5;text-transform:uppercase">${copy.footer}</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`
}
