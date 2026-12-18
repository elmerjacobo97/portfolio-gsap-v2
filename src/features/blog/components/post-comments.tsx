"use client";

import Giscus from "@giscus/react";
import { useTheme } from "next-themes";

import type { Locale } from "@/shared/i18n/config";
import { site } from "@/shared/lib/site";

/** One discussion per article (keyed by slug), shared by the es and en versions. */
export function PostComments({
	slug,
	locale,
	title,
	note,
}: {
	slug: string;
	locale: Locale;
	title: string;
	note: string;
}) {
	const { resolvedTheme } = useTheme();
	const { repo, repoId, category, categoryId } = site.giscus;

	// Without the Giscus ids there is nothing to mount, so the section stays out of the page.
	if (!repoId || !categoryId) return null;

	return (
		<section aria-labelledby="comments-heading" className="mt-16">
			<h2 id="comments-heading" className="u-label text-accent">
				{title}
			</h2>
			<p className="text-body text-text-secondary mt-3 max-w-[58ch]">{note}</p>
			<div className="mt-6">
				<Giscus
					repo={repo as `${string}/${string}`}
					repoId={repoId}
					category={category}
					categoryId={categoryId}
					mapping="specific"
					term={slug}
					reactionsEnabled="1"
					inputPosition="top"
					theme={resolvedTheme === "light" ? "light" : "dark"}
					lang={locale}
					loading="lazy"
				/>
			</div>
		</section>
	);
}
