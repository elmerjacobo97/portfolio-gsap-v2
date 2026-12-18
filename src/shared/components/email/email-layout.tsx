import type { CSSProperties, ReactNode } from 'react'
import {
  Body,
  Column,
  Container,
  Head,
  Html,
  Img,
  Link,
  Preview,
  render,
  Row,
  Section,
  Text,
} from 'react-email'

import type { Locale } from '@/shared/i18n/config'
import { site } from '@/shared/lib/site'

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

// Gmail blocks SVG, so the brand mark is the PNG app icon.
const LOGO_SIZE = 36

const labelStyle: CSSProperties = {
  color: EMAIL_COLORS.textDim,
  fontFamily: EMAIL_FONT_STACK,
  fontSize: 11,
  letterSpacing: '1.5px',
  lineHeight: 1.4,
  margin: 0,
  textTransform: 'uppercase',
}

/** Small uppercase mono label, the email twin of the site's `u-label`. */
export function EmailLabel({
  children,
  marginBottom = 0,
}: {
  children: ReactNode
  marginBottom?: number
}) {
  return <Text style={{ ...labelStyle, marginBottom }}>{children}</Text>
}

export function EmailHeading({ children }: { children: ReactNode }) {
  return (
    <Text
      style={{
        color: EMAIL_COLORS.text,
        fontFamily: EMAIL_BODY_FONT_STACK,
        fontSize: 26,
        fontWeight: 800,
        letterSpacing: '0.5px',
        lineHeight: 1.15,
        margin: 0,
        textTransform: 'uppercase',
      }}
    >
      {children}
    </Text>
  )
}

export function EmailParagraph({
  children,
  tone = 'secondary',
  marginTop = 16,
}: {
  children: ReactNode
  tone?: 'secondary' | 'dim'
  marginTop?: number
}) {
  const isDim = tone === 'dim'
  return (
    <Text
      style={{
        color: isDim ? EMAIL_COLORS.textDim : EMAIL_COLORS.textSecondary,
        fontFamily: EMAIL_BODY_FONT_STACK,
        fontSize: isDim ? 13 : 16,
        lineHeight: isDim ? 1.5 : 1.65,
        margin: `${marginTop}px 0 0`,
      }}
    >
      {children}
    </Text>
  )
}

/** Filled button, same shape as the site's `Button` (8px radius, dark fill). */
export function EmailButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Section style={{ margin: '28px 0 0' }}>
      <Link
        href={href}
        style={{
          background: EMAIL_COLORS.text,
          borderRadius: 8,
          boxSizing: 'border-box',
          color: EMAIL_COLORS.canvas,
          display: 'inline-block',
          fontFamily: EMAIL_FONT_STACK,
          fontSize: 13,
          letterSpacing: '1.5px',
          padding: '15px 28px',
          textDecoration: 'none',
          textTransform: 'uppercase',
        }}
      >
        {children}
      </Link>
    </Section>
  )
}

const footerLinkStyle: CSSProperties = {
  color: EMAIL_COLORS.textDim,
  textDecoration: 'underline',
}

type EmailFooterLink = { label: string; href: string }

/**
 * Footer for emails sent to the public: who sends it, where to find the
 * author, and why the recipient is getting it. Internal notices keep the plain
 * string footer.
 */
export function EmailFooter({
  signature,
  links,
  reason,
  children,
}: {
  signature: string
  links: readonly EmailFooterLink[]
  reason: string
  children?: ReactNode
}) {
  return (
    <>
      <Text style={{ ...labelStyle, color: EMAIL_COLORS.text, lineHeight: 1.8 }}>{signature}</Text>
      <Text style={{ ...labelStyle, lineHeight: 1.8 }}>
        {links.map((link, index) => (
          <span key={link.href}>
            {index > 0 ? ' · ' : null}
            <Link href={link.href} style={footerLinkStyle}>
              {link.label}
            </Link>
          </span>
        ))}
      </Text>
      <Text
        style={{
          color: EMAIL_COLORS.textDim,
          fontFamily: EMAIL_BODY_FONT_STACK,
          fontSize: 12,
          lineHeight: 1.6,
          margin: '12px 0 0',
        }}
      >
        {reason}
        {children ? <br /> : null}
        {children}
      </Text>
    </>
  )
}

/** Site, blog and social links shown in the public footer. */
export function getEmailFooterLinks({
  locale,
  siteLabel,
  blogLabel,
}: {
  locale: Locale
  siteLabel: string
  blogLabel: string
}): EmailFooterLink[] {
  return [
    { label: siteLabel, href: site.url },
    { label: blogLabel, href: new URL(`/${locale}/blog`, site.url).toString() },
    ...site.social
      .filter((network) => network.label !== 'TikTok')
      .map((network) => ({ label: network.label, href: network.href })),
  ]
}

export function EmailLayout({
  locale,
  eyebrow,
  preheader,
  footer,
  children,
}: {
  locale: Locale
  eyebrow: string
  preheader?: string
  footer: ReactNode
  children: ReactNode
}) {
  return (
    <Html lang={locale}>
      <Head>
        <meta name="color-scheme" content="light" />
        <meta name="supported-color-schemes" content="light" />
      </Head>
      {preheader ? <Preview>{preheader}</Preview> : null}
      <Body style={{ background: EMAIL_COLORS.canvas, color: EMAIL_COLORS.text, margin: 0, padding: 0 }}>
        <Container style={{ maxWidth: 560, padding: '40px 16px', width: '100%' }}>
          <Section style={{ padding: '0 4px 16px' }}>
            <Row>
              <Column style={{ width: LOGO_SIZE + 12, verticalAlign: 'middle' }}>
                <Img
                  src={new URL('/icon-192.png', site.url).toString()}
                  alt={site.shortName}
                  width={LOGO_SIZE}
                  height={LOGO_SIZE}
                  style={{ borderRadius: 8, display: 'block' }}
                />
              </Column>
              <Column style={{ verticalAlign: 'middle' }}>
                <EmailLabel>{eyebrow}</EmailLabel>
              </Column>
            </Row>
          </Section>
          <Section
            style={{
              background: EMAIL_COLORS.card,
              border: `1px solid ${EMAIL_COLORS.rule}`,
              borderRadius: 16,
              padding: '32px 28px',
            }}
          >
            {children}
          </Section>
          <Section style={{ padding: '16px 4px 0' }}>
            {typeof footer === 'string' ? (
              <Text style={{ ...labelStyle, lineHeight: 1.8 }}>{footer}</Text>
            ) : (
              footer
            )}
          </Section>
        </Container>
      </Body>
    </Html>
  )
}

/** Renders a template to the HTML and plain-text bodies Resend expects. */
export async function renderEmail(template: ReactNode) {
  const [html, text] = await Promise.all([
    render(template),
    render(template, { plainText: true }),
  ])
  return { html, text }
}
