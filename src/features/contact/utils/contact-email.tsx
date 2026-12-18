import { Column, Link, Row, Section, Text } from 'react-email'

import type { Locale } from '@/shared/i18n/config'
import {
  EMAIL_BODY_FONT_STACK,
  EMAIL_COLORS,
  EmailButton,
  EmailHeading,
  EmailLabel,
  EmailLayout,
  renderEmail,
} from '@/shared/components/email/email-layout'

export type ContactEmailInput = {
  locale: Locale
  name: string
  email: string
  company?: string
  scope?: string
  message: string
}

const EMPTY_VALUE = '—'

const valueStyle = {
  color: EMAIL_COLORS.text,
  fontFamily: EMAIL_BODY_FONT_STACK,
  fontSize: 15,
  lineHeight: 1.5,
  margin: 0,
  wordBreak: 'break-word',
} as const

function DetailRow({
  label,
  isFirst,
  children,
}: {
  label: string
  isFirst: boolean
  children: React.ReactNode
}) {
  return (
    <Row>
      <Column
        style={{
          borderTop: isFirst ? undefined : `1px solid ${EMAIL_COLORS.rule}`,
          padding: `${isFirst ? 0 : 14}px 0 14px`,
        }}
      >
        <EmailLabel marginBottom={4}>{label}</EmailLabel>
        <Text style={valueStyle}>{children}</Text>
      </Column>
    </Row>
  )
}

export async function buildContactEmail({
  locale,
  name,
  email,
  company,
  scope,
  message,
}: ContactEmailInput) {
  const replyUrl = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(
    locale === 'es' ? `Re: tu consulta para ${name}` : `Re: your inquiry, ${name}`,
  )}`

  const details: [string, React.ReactNode][] = [
    ['Nombre', name],
    [
      'Email',
      <Link key="email" href={`mailto:${email}`} style={{ color: EMAIL_COLORS.text, textDecoration: 'underline' }}>
        {email}
      </Link>,
    ],
    ['Empresa', company || EMPTY_VALUE],
    ['Tipo', scope || EMPTY_VALUE],
    ['Idioma', locale],
  ]

  const { html } = await renderEmail(
    <EmailLayout
      locale={locale}
      eyebrow="Elmer Jacobo / Contacto"
      preheader={`Nuevo contacto de ${name} desde el portfolio.`}
      footer="Enviado desde el formulario de elmerjacobo.dev"
    >
      <EmailLabel marginBottom={12}>{`Nuevo mensaje / ${locale.toUpperCase()}`}</EmailLabel>
      <EmailHeading>{`${name} quiere conversar.`}</EmailHeading>
      <Section style={{ margin: '24px 0 0' }}>
        {details.map(([label, value], index) => (
          <DetailRow key={label} label={label} isFirst={index === 0}>
            {value}
          </DetailRow>
        ))}
      </Section>
      <Section
        style={{
          background: EMAIL_COLORS.canvas,
          border: `1px solid ${EMAIL_COLORS.rule}`,
          borderRadius: 12,
          margin: '8px 0 0',
          padding: '18px 20px',
        }}
      >
        <EmailLabel marginBottom={10}>Mensaje</EmailLabel>
        <Text style={{ ...valueStyle, fontSize: 16, lineHeight: 1.65, whiteSpace: 'pre-wrap' }}>
          {message}
        </Text>
      </Section>
      <EmailButton href={replyUrl}>{`Responder a ${name}`}</EmailButton>
    </EmailLayout>,
  )

  const text = `NUEVO CONTACTO\n\nNombre: ${name}\nEmail: ${email}\nEmpresa: ${company || EMPTY_VALUE}\nTipo: ${scope || EMPTY_VALUE}\nIdioma: ${locale}\n\nMENSAJE\n${message}`

  return { html, text }
}
