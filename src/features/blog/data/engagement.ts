import type { SocialIconName } from '@/shared/components/ui/social-links'

export const REACTIONS = ['like', 'love', 'fire'] as const

export type Reaction = (typeof REACTIONS)[number]

export function isReaction(value: string): value is Reaction {
	return (REACTIONS as readonly string[]).includes(value)
}

/** Posts shown on the blog index before "show more"; even so the editorial grid pairs up. */
export const POSTS_PER_PAGE = 8

interface ShareTarget {
	id: string
	label: SocialIconName
	href: (share: { url: string; title: string }) => string
}

export const SHARE_TARGETS: readonly ShareTarget[] = [
	{
		id: 'x',
		label: 'X',
		href: ({ url, title }) =>
			`https://x.com/intent/post?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
	},
	{
		id: 'linkedin',
		label: 'LinkedIn',
		href: ({ url }) =>
			`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
	},
	{
		id: 'whatsapp',
		label: 'WhatsApp',
		href: ({ url, title }) =>
			`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
	},
	{
		id: 'facebook',
		label: 'Facebook',
		href: ({ url }) =>
			`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
	},
]

/** Per-IP budget for the stats endpoint; reads and writes share it. */
export const STATS_RATE_LIMIT = {
	windowMs: 10 * 60 * 1000,
	maxHits: 60,
} as const

export const STORAGE_KEYS = {
	viewedPrefix: 'blog:viewed:',
	reactedPrefix: 'blog:reacted:',
} as const
