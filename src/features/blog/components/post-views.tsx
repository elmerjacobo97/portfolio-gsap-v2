"use client";

import { usePostStats } from "@/features/blog/components/post-stats-provider";

/** Renders nothing until the count loads, so a failed request leaves no gap. */
export function PostViews({
	oneLabel,
	manyLabel,
	numberLocale,
}: {
	oneLabel: string;
	manyLabel: string;
	numberLocale: string;
}) {
	const { views } = usePostStats();
	if (views === null || views < 1) return null;

	return (
		<>
			<span aria-hidden className="u-meta text-outline">
				/
			</span>
			<span className="u-meta text-text-dim">
				{new Intl.NumberFormat(numberLocale).format(views)}{" "}
				{views === 1 ? oneLabel : manyLabel}
			</span>
		</>
	);
}
