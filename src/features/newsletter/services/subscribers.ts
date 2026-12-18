import 'server-only'

import { defaultLocale, hasLocale, type Locale } from '@/shared/i18n/config'
import { getSupabaseAdmin } from '@/shared/lib/supabase/admin'

const UNIQUE_VIOLATION = '23505'

export type TokenResult = 'done' | 'invalid'

/**
 * Registers or re-arms a pending subscription. Returns the token to email, or
 * null when nothing should be sent (already confirmed). Callers answer the
 * visitor the same way either way, so the form never reveals who is subscribed.
 * Emails are stored lowercase, which is what the unique index compares.
 */
export async function requestSubscription(
  email: string,
  locale: Locale,
): Promise<{ confirmToken: string } | null> {
  const supabase = getSupabaseAdmin()

  const existing = await supabase
    .from('newsletter_subscribers')
    .select('id, status, confirm_token')
    .eq('email', email)
    .maybeSingle()
  if (existing.error) throw existing.error

  if (existing.data) {
    if (existing.data.status === 'confirmed') return null

    const { error } = await supabase
      .from('newsletter_subscribers')
      .update({ status: 'pending', locale, confirmed_at: null })
      .eq('id', existing.data.id)
    if (error) throw error
    return { confirmToken: existing.data.confirm_token }
  }

  const inserted = await supabase
    .from('newsletter_subscribers')
    .insert({ email, locale })
    .select('confirm_token')
    .single()

  // Two requests for the same email raced: take the update path instead.
  if (inserted.error?.code === UNIQUE_VIOLATION) {
    return requestSubscription(email, locale)
  }
  if (inserted.error) throw inserted.error
  return { confirmToken: inserted.data.confirm_token }
}

export type ConfirmResult = {
  status: TokenResult
  /** Set only on the pending -> confirmed transition, never on repeat clicks. */
  newlyConfirmed?: { email: string; locale: Locale }
}

export async function confirmByToken(token: string): Promise<ConfirmResult> {
  const supabase = getSupabaseAdmin()

  const found = await supabase
    .from('newsletter_subscribers')
    .select('id, status, email, locale')
    .eq('confirm_token', token)
    .maybeSingle()
  if (found.error) throw found.error

  // An unsubscribed address must go through the form again.
  if (!found.data || found.data.status === 'unsubscribed') {
    return { status: 'invalid' }
  }
  if (found.data.status !== 'pending') return { status: 'done' }

  // The status filter makes the transition atomic: two quick clicks confirm once.
  const { data, error } = await supabase
    .from('newsletter_subscribers')
    .update({ status: 'confirmed', confirmed_at: new Date().toISOString() })
    .eq('id', found.data.id)
    .eq('status', 'pending')
    .select('id')
  if (error) throw error

  if (data.length === 0) return { status: 'done' }
  return {
    status: 'done',
    newlyConfirmed: {
      email: found.data.email,
      locale: hasLocale(found.data.locale) ? found.data.locale : defaultLocale,
    },
  }
}

export async function countConfirmedSubscribers(): Promise<number> {
  const { count, error } = await getSupabaseAdmin()
    .from('newsletter_subscribers')
    .select('id', { count: 'exact', head: true })
    .eq('status', 'confirmed')
  if (error) throw error
  return count ?? 0
}

export async function unsubscribeByToken(token: string): Promise<TokenResult> {
  const { data, error } = await getSupabaseAdmin()
    .from('newsletter_subscribers')
    .update({ status: 'unsubscribed' })
    .eq('unsubscribe_token', token)
    .select('id')
  if (error) throw error
  return data.length > 0 ? 'done' : 'invalid'
}
