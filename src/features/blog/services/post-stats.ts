import 'server-only'

import { getSupabaseAdmin } from '@/shared/lib/supabase/admin'
import { REACTIONS, isReaction, type Reaction } from '../data/engagement'

export interface PostStats {
	views: number
	reactions: Record<Reaction, number>
}

export async function getPostStats(slug: string): Promise<PostStats> {
	const supabase = getSupabaseAdmin()

	const [stats, reactionRows] = await Promise.all([
		supabase.from('post_stats').select('views').eq('slug', slug).maybeSingle(),
		supabase.from('post_reactions').select('reaction, count').eq('slug', slug),
	])
	if (stats.error) throw stats.error
	if (reactionRows.error) throw reactionRows.error

	const reactions = Object.fromEntries(
		REACTIONS.map((reaction) => [reaction, 0]),
	) as Record<Reaction, number>
	for (const row of reactionRows.data) {
		if (isReaction(row.reaction)) reactions[row.reaction] = row.count
	}

	return { views: stats.data?.views ?? 0, reactions }
}

export async function registerView(slug: string): Promise<number> {
	const { data, error } = await getSupabaseAdmin().rpc('increment_post_view', {
		p_slug: slug,
	})
	if (error) throw error
	return data
}

export async function adjustReaction(
	slug: string,
	reaction: Reaction,
	delta: 1 | -1,
): Promise<number> {
	const { data, error } = await getSupabaseAdmin().rpc('adjust_post_reaction', {
		p_slug: slug,
		p_reaction: reaction,
		p_delta: delta,
	})
	if (error) throw error
	return data
}
