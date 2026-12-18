"use client";

import { Flame, Heart, ThumbsUp, type LucideIcon } from "lucide-react";

import { cn } from "@/shared/lib/cn";
import { usePostStats } from "@/features/blog/components/post-stats-provider";
import { REACTIONS, type Reaction } from "@/features/blog/data/engagement";

const ICONS: Record<Reaction, LucideIcon> = {
	like: ThumbsUp,
	love: Heart,
	fire: Flame,
};

export function Reactions({
	title,
	labels,
}: {
	title: string;
	labels: Record<Reaction, string>;
}) {
	const { reactions, reacted, toggleReaction } = usePostStats();
	if (!reactions) return null;

	return (
		<section aria-labelledby="reactions-heading" className="mt-12">
			<h2 id="reactions-heading" className="u-label text-accent">
				{title}
			</h2>
			<ul className="mt-5 flex flex-wrap gap-3">
				{REACTIONS.map((reaction) => {
					const Icon = ICONS[reaction];
					const active = reacted.includes(reaction);

					return (
						<li key={reaction}>
							<button
								type="button"
								aria-pressed={active}
								onClick={() => toggleReaction(reaction)}
								className={cn(
									"u-label inline-flex min-h-11 items-center gap-2 rounded-lg border px-4 py-2.5 transition-colors duration-200",
									active
										? "border-accent bg-surface-inset text-accent"
										: "border-rule bg-surface-inset text-text-dim hover:border-accent hover:text-accent",
								)}
							>
								<Icon aria-hidden size={14} strokeWidth={1.75} />
								{labels[reaction]}
								<span className="text-text-secondary tabular-nums">
									{reactions[reaction]}
								</span>
							</button>
						</li>
					);
				})}
			</ul>
		</section>
	);
}
