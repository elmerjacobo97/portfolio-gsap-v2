import 'server-only'

import type { Locale } from '@/shared/i18n/config'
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

export async function confirmByToken(token: string): Promise<TokenResult> {
  const supabase = getSupabaseAdmin()

  const found = await supabase
    .from('newsletter_subscribers')
    .select('id, status')
    .eq('confirm_token', token)
    .maybeSingle()
  if (found.error) throw found.error

  // An unsubscribed address must go through the form again.
  if (!found.data || found.data.status === 'unsubscribed') return 'invalid'

  if (found.data.status === 'pending') {
    const { error } = await supabase
      .from('newsletter_subscribers')
      .update({ status: 'confirmed', confirmed_at: new Date().toISOString() })
      .eq('id', found.data.id)
    if (error) throw error
  }
  return 'done'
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
