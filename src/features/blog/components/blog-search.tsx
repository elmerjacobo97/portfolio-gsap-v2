"use client";

import { Rss, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { PLACEMENTS, placement } from "./post-placement";
import { normalizeText } from "@/shared/lib/text";

function readFiltersFromUrl(validCategories: readonly string[]) {
	const params = new URLSearchParams(window.location.search);
	const nextQuery = params.get("q") ?? "";
	const rawCategory = params.get("category") ?? "";
	const nextCategory = validCategories.includes(rawCategory) ? rawCategory : "";
	return { nextQuery, nextCategory };
}

function syncUrlFilters(query: string, category: string) {
	const params = new URLSearchParams(window.location.search);
	const trimmed = query.trim();

	if (trimmed) params.set("q", trimmed);
	else params.delete("q");

	if (category) params.set("category", category);
	else params.delete("category");

	const search = params.toString();
	const nextUrl = `${window.location.pathname}${search ? `?${search}` : ""}${window.location.hash}`;
	const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;

	if (nextUrl !== currentUrl) {
		window.history.replaceState(window.history.state, "", nextUrl);
	}
}

export function BlogSearch({
	children,
	label,
	placeholder,
	clearLabel,
	noResults,
	categories,
	allLabel,
	rssHref,
	rssLabel,
	totalCount,
	pageSize,
	loadMoreLabel,
}: {
	children: React.ReactNode;
	label: string;
	placeholder: string;
	clearLabel: string;
	noResults: string;
	categories: string[];
	allLabel: string;
	rssHref: string;
	rssLabel: string;
	totalCount: number;
	pageSize: number;
	loadMoreLabel: string;
}) {
	const rootRef = useRef<HTMLDivElement>(null);
	const [query, setQuery] = useState("");
	const [category, setCategory] = useState("");
	const [limit, setLimit] = useState(pageSize);

	useEffect(() => {
		const applyFromUrl = () => {
			const { nextQuery, nextCategory } = readFiltersFromUrl(categories);
			setQuery(nextQuery);
			setCategory(nextCategory);
		};

		applyFromUrl();
		window.addEventListener("popstate", applyFromUrl);
		return () => window.removeEventListener("popstate", applyFromUrl);
	}, [categories]);

	function updateQuery(nextQuery: string) {
		setQuery(nextQuery);
		syncUrlFilters(nextQuery, category);
	}

	function updateCategory(nextCategory: string) {
		setCategory(nextCategory);
		syncUrlFilters(query, nextCategory);
	}

	useEffect(() => {
		const root = rootRef.current;
		if (!root) return;

		const normalizedQuery = normalizeText(query.trim());
		const cards = Array.from(
			root.querySelectorAll<HTMLElement>("[data-post-search]"),
		);
		// Pagination only applies to the unfiltered list: a search or category
		// should always show every match.
		const isFiltering = Boolean(normalizedQuery || category);
		const cap = isFiltering ? Number.POSITIVE_INFINITY : limit;
		let matched = 0;
		let visible = 0;

		for (const card of cards) {
			const matches =
				(!category || card.dataset.postCategory === category) &&
				(!normalizedQuery ||
					normalizeText(card.dataset.postSearch ?? "").includes(
						normalizedQuery,
					));
			if (matches) matched += 1;
			const shown = matches && matched <= cap;
			card.hidden = !shown;
			card.setAttribute("aria-hidden", String(!shown));
			if (!shown) continue;

			// Re-pack the editorial grid so hidden posts leave no gaps.
			card.classList.remove(...PLACEMENTS);
			card.classList.add(...placement(visible).split(" "));
			for (const number of card.querySelectorAll("[data-post-number]")) {
				number.textContent = String(visible + 1).padStart(2, "0");
			}
			visible += 1;
		}

		const noResultsMessage = root.querySelector<HTMLElement>(
			"[data-no-results]",
		);
		if (noResultsMessage) noResultsMessage.hidden = matched > 0;

		const loadMore = root.querySelector<HTMLElement>("[data-load-more]");
		if (loadMore) loadMore.hidden = matched <= cap;
	}, [query, category, limit]);

	return (
		<div ref={rootRef}>
			<div className="grid-page mt-12 md:mt-16">
				<form
					role="search"
					onSubmit={(event) => event.preventDefault()}
					className="col-span-12 lg:col-span-10 lg:col-start-2"
				>
					<div className="flex items-center justify-between gap-4">
						<label htmlFor="blog-search" className="u-label text-accent">
							{label}
						</label>
						<a
							href={rssHref}
							className="u-label text-text-dim hover:text-accent inline-flex items-center gap-1.5 transition-colors duration-200"
						>
							<Rss aria-hidden size={13} strokeWidth={1.75} />
							{rssLabel}
						</a>
					</div>
					<div className="border-rule bg-surface-inset focus-within:border-accent relative mt-3 flex items-center rounded-xl border transition-colors duration-200">
						<Search
							aria-hidden
							size={18}
							strokeWidth={1.75}
							className="text-text-dim ml-4 shrink-0"
						/>
						<input
							id="blog-search"
							value={query}
							onChange={(event) => updateQuery(event.target.value)}
							placeholder={placeholder}
							className="text-body text-text placeholder:text-text-dim min-h-12 min-w-0 flex-1 bg-transparent px-3 py-3 outline-none"
						/>
						{query ? (
							<button
								type="button"
								onClick={() => updateQuery("")}
								aria-label={clearLabel}
								className="text-text-dim hover:text-accent hover:bg-surface-raised mr-2 inline-flex shrink-0 rounded-lg p-2 transition-colors duration-200"
							>
								<X aria-hidden size={16} strokeWidth={1.75} />
							</button>
						) : null}
					</div>
				</form>

				<ul className="col-span-12 mt-4 flex flex-wrap gap-2 lg:col-span-10 lg:col-start-2">
					{["", ...categories].map((item) => (
						<li key={item}>
							<button
								type="button"
								onClick={() => updateCategory(item)}
								aria-pressed={category === item}
								className={`u-label border-rule rounded-lg border px-3 py-2 transition-colors duration-200 ${
									category === item
										? "bg-accent text-on-accent border-accent"
										: "bg-surface-inset text-text-dim hover:border-rule-strong hover:text-accent"
								}`}
							>
								{item || allLabel}
							</button>
						</li>
					))}
				</ul>
			</div>

			{children}

			<div
				data-load-more
				hidden={totalCount <= pageSize}
				className="grid-page mt-12 md:mt-16"
			>
				<button
					type="button"
					onClick={() => setLimit((current) => current + pageSize)}
					className="u-meta border-rule-strong text-text hover:border-accent hover:text-accent col-span-12 inline-flex min-h-11 items-center justify-center justify-self-start rounded-lg border px-4 py-3 transition-colors duration-200 lg:col-span-10 lg:col-start-2"
				>
					{loadMoreLabel}
				</button>
			</div>

			<p
				data-no-results
				hidden
				className="text-body text-text-secondary page-pad mt-16 md:mt-20"
			>
				{noResults}
			</p>
		</div>
	);
}
