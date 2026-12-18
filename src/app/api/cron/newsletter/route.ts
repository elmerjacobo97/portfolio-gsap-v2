import type { NextRequest } from 'next/server'

import { getPosts } from '@/features/blog/services/posts'
import {
  broadcastNewPosts,
  type PostsByLocale,
} from '@/features/newsletter/services/broadcast'

// A full batch loop plus Resend's pacing can outlast the default limit.
export const maxDuration = 60

export async function GET(request: NextRequest) {
  const cronSecret = process.env.CRON_SECRET
  // Vercel sends CRON_SECRET as a Bearer token. Missing secret means closed.
  if (!cronSecret || request.headers.get('authorization') !== `Bearer ${cronSecret}`) {
    return new Response('Unauthorized', { status: 401 })
  }

  try {
    // A literal record: adding a locale becomes a type error here until handled.
    const postsByLocale: PostsByLocale = {
      es: await getPosts('es'),
      en: await getPosts('en'),
    }
    return Response.json({ sent: await broadcastNewPosts(postsByLocale) })
  } catch (error) {
    console.error('[newsletter] cron failed:', error)
    return Response.json({ error: 'broadcast_failed' }, { status: 500 })
  }
}
