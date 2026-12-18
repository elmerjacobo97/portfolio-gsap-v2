import { ViewTransition } from "react";

import type { BlogPostMeta } from "../services/posts";
import { formatPostDate } from "../services/posts";
import type { Locale } from "@/shared/i18n/config";
import { placement } from "./post-placement";
import { cn } from "@/shared/lib/cn";
import { TransitionLink } from "@/shared/components/motion/transition-link";
import { ArrowLink } from "@/shared/components/ui/arrow-link";

/** Editorial post card. Motion belongs to the list entrance; hover only changes color. */
export function PostCard({
	post,
	locale,
	index,
	readLabel,
	readingUnit,
	hidden,
}: {
	post: BlogPostMeta;
	locale: Locale;
	index: number;
	readLabel: string;
	readingUnit: string;
	/** Pagination: still in the HTML for crawlers, revealed by "show more". */
	hidden?: boolean;
}) {
	const href = `/${locale}/blog/${post.slug}`;
	const tags = post.tags
		.filter((tag) => tag.toLowerCase() !== post.category?.toLowerCase())
		.slice(0, 3);

	return (
		<article
			hidden={hidden}
			className={cn(
				"post-card surface-sheen surface-sheen-hover group border-rule bg-surface-inset hover:border-accent relative flex flex-col overflow-hidden rounded-2xl border p-6 transition-colors duration-250 md:p-8",
				"col-span-12",
				placement(index),
			)}
			data-post-category={post.category}
			data-post-search={[post.title, post.description, post.category, post.slug, ...post.tags]
				.filter(Boolean)
				.join(" ")}
		>
			<div className="border-rule relative flex items-baseline justify-between gap-6 border-b pb-3">
				<div className="u-meta text-text-dim flex min-w-0 flex-wrap gap-x-3 gap-y-1">
					<span data-post-number className="text-accent">
						{String(index + 1).padStart(2, "0")}
					</span>
					<span>{formatPostDate(post.date, locale)}</span>
				</div>
				<span className="u-label text-text-dim hidden shrink-0 sm:block">
					{post.category ? `${post.category} · ` : ""}
					{post.readingMinutes} {readingUnit}
				</span>
			</div>

			<div className="relative mt-5 flex flex-1 flex-col">
				<h3 className="text-h2 u-wide">
					<ViewTransition
						name={`post-title-${post.slug}`}
						share="morph"
						default="none"
					>
						<TransitionLink
							href={href}
							className="decoration-accent inline-block w-fit underline-offset-4 transition-colors duration-300 group-hover:text-accent hover:underline focus-visible:underline"
						>
							{post.title}
						</TransitionLink>
					</ViewTransition>
				</h3>
				<div className="mt-3 flex flex-1 items-end justify-between gap-6">
					<p className="text-body text-text-secondary line-clamp-3 max-w-[54ch] self-start">
						{post.description}
					</p>
					<span
						aria-hidden
						data-post-number
						className="u-wide hidden shrink-0 self-end text-[clamp(3rem,5.5vw,5.25rem)] leading-[0.8] text-transparent select-none [-webkit-text-stroke:1px_var(--color-accent-fill)] sm:block"
					>
						{String(index + 1).padStart(2, "0")}
					</span>
				</div>
			</div>

			<div className="border-rule relative mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t pt-3">
				<ArrowLink
					href={href}
					tone="outline"
					analyticsEvent="post_view"
					analyticsSource={post.slug}
					className="u-meta"
				>
					{readLabel}
				</ArrowLink>
				{tags.length > 0 && (
					<ul className="u-label text-text-dim flex flex-wrap gap-x-3 gap-y-1">
						{tags.map((tag) => (
							<li key={tag}>{tag}</li>
						))}
					</ul>
				)}
			</div>
		</article>
	);
}
