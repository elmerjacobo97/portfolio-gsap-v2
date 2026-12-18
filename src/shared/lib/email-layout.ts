import type { Locale } from '@/shared/i18n/config'

// Mirrors the site's light theme tokens (html.light in globals.css). Email
// clients cannot load Geist Pixel, so headings fall back to a bold uppercase
// system stack with the same wide tracking.
export const EMAIL_COLORS = {
  canvas: '#f3f0e8',
  card: '#e8e4da',
  rule: '#d5d1c5',
  text: '#0a0a09',
  textSecondary: '#26251f',
  textDim: '#57554e',
} as const

export const EMAIL_FONT_STACK = `ui-monospace,'SF Mono',Menlo,Consolas,monospace`
export const EMAIL_BODY_FONT_STACK = 'Arial,Helvetica,sans-serif'

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/** Small uppercase mono label, the email twin of the site's `u-label`. */
export function emailLabel(text: string, margin = '0') {
  return `<p style="color:${EMAIL_COLORS.textDim};font-family:${EMAIL_FONT_STACK};font-size:11px;letter-spacing:1.5px;line-height:1.4;margin:${margin};text-transform:uppercase">${text}</p>`
}

export function emailHeading(text: string) {
  return `<h1 style="color:${EMAIL_COLORS.text};font-family:${EMAIL_BODY_FONT_STACK};font-size:26px;font-weight:800;letter-spacing:0.5px;line-height:1.15;margin:0;text-transform:uppercase">${text}</h1>`
}

/** Filled button, same shape as the site's `Button` (8px radius, dark fill). */
export function emailButton(href: string, label: string) {
  return `<a href="${href}" style="background:${EMAIL_COLORS.text};border-radius:8px;color:${EMAIL_COLORS.canvas};display:inline-block;font-family:${EMAIL_FONT_STACK};font-size:13px;letter-spacing:1.5px;padding:15px 28px;text-decoration:none;text-transform:uppercase">${label}</a>`
}

export function renderEmailLayout({
  locale,
  eyebrow,
  preheader,
  content,
  footer,
}: {
  locale: Locale
  eyebrow: string
  preheader?: string
  /** Trusted HTML: callers escape any user input before passing it in. */
  content: string
  footer: string
}) {
  return `<!doctype html>
<html lang="${locale}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="light">
    <meta name="supported-color-schemes" content="light">
  </head>
  <body style="margin:0;padding:0;background:${EMAIL_COLORS.canvas};color:${EMAIL_COLORS.text}">
    ${preheader ? `<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">${preheader}</div>` : ''}
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:${EMAIL_COLORS.canvas};margin:0;padding:0;width:100%">
      <tr>
        <td style="padding:40px 16px">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:0 auto;max-width:560px;width:100%">
            <tr>
              <td style="padding:0 4px 16px">${emailLabel(eyebrow)}</td>
            </tr>
            <tr>
              <td style="background:${EMAIL_COLORS.card};border:1px solid ${EMAIL_COLORS.rule};border-radius:16px;padding:32px 28px">${content}</td>
            </tr>
            <tr>
              <td style="padding:16px 4px 0">${emailLabel(footer)}</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`
}
