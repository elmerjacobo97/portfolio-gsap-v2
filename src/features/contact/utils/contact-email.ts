import type { Locale } from '@/shared/i18n/config'
import {
  EMAIL_BODY_FONT_STACK,
  EMAIL_COLORS,
  emailButton,
  emailHeading,
  emailLabel,
  escapeHtml,
  renderEmailLayout,
} from '@/shared/lib/email-layout'

export type ContactEmailInput = {
  locale: Locale
  name: string
  email: string
  company?: string
  scope?: string
  message: string
}

const EMPTY_VALUE = '—'

function detailRow(label: string, valueHtml: string, isFirst: boolean) {
  const rule = isFirst ? '' : `border-top:1px solid ${EMAIL_COLORS.rule};`
  return `<tr>
    <td style="${rule}padding:${isFirst ? '0' : '14px'} 0 14px">
      ${emailLabel(label, '0 0 4px')}
      <p style="color:${EMAIL_COLORS.text};font-family:${EMAIL_BODY_FONT_STACK};font-size:15px;line-height:1.5;margin:0;word-break:break-word">${valueHtml}</p>
    </td>
  </tr>`
}

export function buildContactEmail({
  locale,
  name,
  email,
  company,
  scope,
  message,
}: ContactEmailInput) {
  const safeName = escapeHtml(name)
  const safeEmail = escapeHtml(email)

  const details = [
    ['Nombre', safeName],
    [
      'Email',
      `<a href="mailto:${safeEmail}" style="color:${EMAIL_COLORS.text};text-decoration:underline">${safeEmail}</a>`,
    ],
    ['Empresa', escapeHtml(company || EMPTY_VALUE)],
    ['Tipo', escapeHtml(scope || EMPTY_VALUE)],
    ['Idioma', locale],
  ]
    .map(([label, value], index) => detailRow(label, value, index === 0))
    .join('')

  const replyUrl = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(
    locale === 'es' ? `Re: tu consulta para ${name}` : `Re: your inquiry, ${name}`,
  )}`

  const content = `${emailLabel(`Nuevo mensaje / ${locale.toUpperCase()}`, '0 0 12px')}
    ${emailHeading(`${safeName} quiere conversar.`)}
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:24px 0 0">${details}</table>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:${EMAIL_COLORS.canvas};border:1px solid ${EMAIL_COLORS.rule};border-radius:12px;margin:8px 0 0">
      <tr>
        <td style="padding:18px 20px">
          ${emailLabel('Mensaje', '0 0 10px')}
          <p style="color:${EMAIL_COLORS.text};font-family:${EMAIL_BODY_FONT_STACK};font-size:16px;line-height:1.65;margin:0;word-break:break-word">${escapeHtml(message).replace(/\n/g, '<br />')}</p>
        </td>
      </tr>
    </table>
    <p style="margin:28px 0 0">${emailButton(replyUrl, `Responder a ${safeName}`)}</p>`

  const html = renderEmailLayout({
    locale,
    eyebrow: 'Elmer Jacobo / Contacto',
    preheader: `Nuevo contacto de ${safeName} desde el portfolio.`,
    content,
    footer: 'Enviado desde el formulario de elmerjacobo.dev',
  })

  const text = `NUEVO CONTACTO\n\nNombre: ${name}\nEmail: ${email}\nEmpresa: ${company || EMPTY_VALUE}\nTipo: ${scope || EMPTY_VALUE}\nIdioma: ${locale}\n\nMENSAJE\n${message}`

  return { html, text }
}
