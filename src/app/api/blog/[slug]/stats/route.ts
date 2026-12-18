import { NextResponse, type NextRequest } from 'next/server'
import { z } from 'zod'

import { locales } from '@/shared/i18n/config'
import { createRateLimiter, getClientIp } from '@/shared/lib/rate-limit'
import { REACTIONS, STATS_RATE_LIMIT } from '@/features/blog/data/engagement'
import { postExists } from '@/features/blog/services/posts'
import {
	adjustReaction,
	getPostStats,
	registerView,
} from '@/features/blog/services/post-stats'

type RouteContext = { params: Promise<{ slug: string }> }

const statsRateLimit = createRateLimiter(STATS_RATE_LIMIT)

const bodySchema = z.discriminatedUnion('type', [
	z.object({ type: z.literal('view') }),
	z.object({
		type: z.literal('reaction'),
		reaction: z.enum(REACTIONS),
		delta: z.union([z.literal(1), z.literal(-1)]),
	}),
])

function json(body: unknown, status = 200) {
	return NextResponse.json(body, {
		status,
		headers: { 'Cache-Control': 'no-store' },
	})
}

/** The slug is shared across locales, so a post in any locale is enough. */
async function slugExists(slug: string) {
	const found = await Promise.all(locales.map((locale) => postExists(locale, slug)))
	return found.some(Boolean)
}

/** Returns a ready-made error response, or null when the request may proceed. */
async function rejectRequest(request: NextRequest, slug: string) {
	if (!statsRateLimit(getClientIp(request.headers)).ok) {
		return json({ error: 'rate_limited' }, 429)
	}
	if (!(await slugExists(slug))) return json({ error: 'not_found' }, 404)
	return null
}

export async function GET(request: NextRequest, { params }: RouteContext) {
	const { slug } = await params
	const rejection = await rejectRequest(request, slug)
	if (rejection) return rejection

	try {
		return json(await getPostStats(slug))
	} catch (error) {
		console.error('[blog-stats] read failed:', error)
		return json({ error: 'unavailable' }, 500)
	}
}

export async function POST(request: NextRequest, { params }: RouteContext) {
	const { slug } = await params

	const parsed = bodySchema.safeParse(await request.json().catch(() => null))
	if (!parsed.success) return json({ error: 'invalid_body' }, 400)

	const rejection = await rejectRequest(request, slug)
	if (rejection) return rejection

	try {
		if (parsed.data.type === 'view') {
			return json({ views: await registerView(slug) })
		}
		const { reaction, delta } = parsed.data
		return json({ reaction, count: await adjustReaction(slug, reaction, delta) })
	} catch (error) {
		console.error('[blog-stats] write failed:', error)
		return json({ error: 'unavailable' }, 500)
	}
}
