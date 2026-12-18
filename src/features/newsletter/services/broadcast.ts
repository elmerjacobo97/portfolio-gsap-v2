import 'server-only'

import { Resend } from 'resend'

import { NEWSLETTER_BROADCAST } from '../data/newsletter'
import { buildPostEmail } from '../utils/post-email-template'
import { locales, type Locale } from '@/shared/i18n/config'
import { getDictionary } from '@/shared/i18n/get-dictionary'
import { site } from '@/shared/lib/site'
import { getSupabaseAdmin } from '@/shared/lib/supabase/admin'

const DAY_MS = 24 * 60 * 60 * 1000
const UNIQUE_VIOLATION = '23505'

type Subscriber = { email: string; unsubscribe_token: string }

/** The slice of a blog post the newsletter needs. The caller supplies it: features never import each other. */
export type BroadcastPost = {
  slug: string
  title: string
  description: string
  date: Date
}

export type PostsByLocale = Record<Locale, BroadcastPost[]>

export type BroadcastReport = {
  slug: string
  recipients: number
  failedBatches: number
}

function chunk<T>(items: T[], size: number) {
  const chunks: T[][] = []
  for (let i = 0; i < items.length; i += size) chunks.push(items.slice(i, i + size))
  return chunks
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

function isEligible(post: BroadcastPost, now: Date) {
  const age = now.getTime() - post.date.getTime()
  return age >= 0 && age <= NEWSLETTER_BROADCAST.maxPostAgeDays * DAY_MS
}

/** Inserting the slug is the lock: only one run can win it, so a post is mailed once. */
async function claimPost(slug: string) {
  const { error } = await getSupabaseAdmin()
    .from('newsletter_sends')
    .insert({ slug })
  if (!error) return true
  if (error.code === UNIQUE_VIOLATION) return false
  throw error
}

async function releaseClaim(slug: string) {
  await getSupabaseAdmin().from('newsletter_sends').delete().eq('slug', slug)
}

async function getSubscribers(locale: Locale): Promise<Subscriber[]> {
  const { data, error } = await getSupabaseAdmin()
    .from('newsletter_subscribers')
    .select('email, unsubscribe_token')
    .eq('status', 'confirmed')
    .eq('locale', locale)
  if (error) throw error
  return data
}

async function sendToLocale({
  resend,
  from,
  locale,
  post,
}: {
  resend: Resend
  from: string
  locale: Locale
  post: BroadcastPost
}) {
  const subscribers = await getSubscribers(locale)
  if (subscribers.length === 0) return { sent: 0, failedBatches: 0 }

  const copy = (await getDictionary(locale)).newsletter.email
  const url = new URL(`/${locale}/blog/${post.slug}`, site.url).toString()
  const coverUrl = new URL(`/${locale}/blog/${post.slug}/opengraph-image`, site.url).toString()
  let sent = 0
  let failedBatches = 0

  for (const [index, batch] of chunk(subscribers, NEWSLETTER_BROADCAST.batchSize).entries()) {
    const emails = await Promise.all(batch.map(async (subscriber) => {
      const unsubscribeUrl = new URL(
        `/${locale}/newsletter/unsubscribe?token=${subscriber.unsubscribe_token}`,
        site.url,
      ).toString()
      const { html, text } = await buildPostEmail({
        locale,
        brandName: site.shortName,
        copy,
        post: { title: post.title, description: post.description, url, coverUrl },
        unsubscribeUrl,
      })
      return {
        from,
        to: [subscriber.email],
        subject: post.title,
        html,
        text,
        headers: { 'List-Unsubscribe': `<${unsubscribeUrl}>` },
      }
    }))

    // The key makes a retry of the same batch a no-op if the first call landed.
    const { error } = await resend.batch.send(emails, {
      idempotencyKey: `newsletter/${post.slug}/${locale}/${index}`,
    })
    if (error) {
      console.error(`[newsletter] batch ${post.slug}/${locale}/${index} failed:`, error)
      failedBatches += 1
    } else {
      sent += batch.length
    }
    await sleep(NEWSLETTER_BROADCAST.batchDelayMs)
  }

  return { sent, failedBatches }
}

/**
 * Mails every recent, not-yet-sent article to the confirmed subscribers of the
 * locales it exists in. Safe to run repeatedly: the claim in `newsletter_sends`
 * guarantees one send per slug.
 */
export async function broadcastNewPosts(
  postsByLocale: PostsByLocale,
  now = new Date(),
): Promise<BroadcastReport[]> {
  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.CONTACT_FROM_EMAIL
  if (!apiKey || !from) throw new Error('Missing RESEND_API_KEY / CONTACT_FROM_EMAIL')
  const resend = new Resend(apiKey)

  const eligible = Object.fromEntries(
    locales.map((locale) => [locale, postsByLocale[locale].filter((post) => isEligible(post, now))]),
  ) as PostsByLocale
  const slugs = new Set(locales.flatMap((locale) => eligible[locale].map((post) => post.slug)))

  const reports: BroadcastReport[] = []
  for (const slug of slugs) {
    if (!(await claimPost(slug))) continue

    let recipients = 0
    let failedBatches = 0
    try {
      for (const locale of locales) {
        const post = eligible[locale].find((candidate) => candidate.slug === slug)
        if (!post) continue
        const result = await sendToLocale({ resend, from, locale, post })
        recipients += result.sent
        failedBatches += result.failedBatches
      }
    } catch (error) {
      console.error(`[newsletter] broadcast ${slug} crashed:`, error)
      failedBatches += 1
    }

    // Nothing went out and something failed: free the claim so the next run retries.
    if (recipients === 0 && failedBatches > 0) {
      await releaseClaim(slug)
    } else {
      await getSupabaseAdmin().from('newsletter_sends').update({ recipients }).eq('slug', slug)
    }
    reports.push({ slug, recipients, failedBatches })
  }
  return reports
}
