"use client";

import type { PostHeading } from "../utils/headings";
import { ScrollSmoother } from "@/shared/lib/gsap";
import { REDUCED } from "@/shared/lib/motion";

export function TableOfContents({
	title,
	headings,
}: {
	title: string;
	headings: PostHeading[];
}) {
	if (headings.length < 2) return null;

	function handleClick(
		event: React.MouseEvent<HTMLAnchorElement>,
		id: string,
	) {
		if (
			event.metaKey ||
			event.ctrlKey ||
			event.shiftKey ||
			event.altKey ||
			event.button !== 0
		) {
			return;
		}

		const target = document.getElementById(id);
		if (!target) return;

		event.preventDefault();
		const reduced = window.matchMedia(REDUCED).matches;
		const smoother = ScrollSmoother.get();

		window.history.replaceState(null, "", `#${id}`);

		if (smoother) {
			smoother.scrollTo(target, !reduced, "top 112px");
		} else {
			target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
		}
	}

	const items = headings.reduce<Array<PostHeading & { marker: string }>>(
		(acc, heading) => {
			const h2Count = acc.filter((item) => item.level === 2).length;
			const marker =
				heading.level === 2 ? String(h2Count + 1).padStart(2, "0") : "—";
			acc.push({ ...heading, marker });
			return acc;
		},
		[],
	);

	return (
		<nav
			aria-label={title}
			className="bg-surface-inset border-rule mt-10 border px-6 py-5"
		>
			<p className="u-label text-accent">{title}</p>
			<ol className="mt-4 space-y-2">
				{items.map((heading) => (
					<li
						key={heading.id}
						className={heading.level === 3 ? "pl-5" : undefined}
					>
						<a
							href={`#${heading.id}`}
							onClick={(event) => handleClick(event, heading.id)}
							className="text-body text-text-secondary hover:text-accent inline-flex items-baseline gap-3 text-[0.9375rem] transition-colors duration-200"
						>
							<span
								aria-hidden
								className="u-label text-text-dim shrink-0 tabular-nums"
							>
								{heading.marker}
							</span>
							<span>{heading.text}</span>
						</a>
					</li>
				))}
			</ol>
		</nav>
	);
}
