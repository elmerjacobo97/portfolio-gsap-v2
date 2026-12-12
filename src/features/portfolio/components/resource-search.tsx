"use client";

import { Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { normalizeText } from "@/shared/lib/text";

/**
 * Text-only search, modeled on the blog's search bar. No category chips here:
 * each resource already has a unique category (Claude Code, Laravel, Git...),
 * so a chip would just re-select a single card — the search box covers that
 * same case and more (titles, tags, descriptions).
 */
function syncQueryToUrl(query: string) {
	const params = new URLSearchParams(window.location.search);
	const trimmed = query.trim();

	if (trimmed) params.set("q", trimmed);
	else params.delete("q");

	const search = params.toString();
	const nextUrl = `${window.location.pathname}${search ? `?${search}` : ""}${window.location.hash}`;
	const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;

	if (nextUrl !== currentUrl) {
		window.history.replaceState(window.history.state, "", nextUrl);
	}
}

export function ResourceSearch({
	children,
	label,
	placeholder,
	clearLabel,
	noResults,
}: {
	children: React.ReactNode;
	label: string;
	placeholder: string;
	clearLabel: string;
	noResults: string;
}) {
	const rootRef = useRef<HTMLDivElement>(null);
	const [query, setQuery] = useState("");

	useEffect(() => {
		const applyFromUrl = () => {
			const params = new URLSearchParams(window.location.search);
			setQuery(params.get("q") ?? "");
		};

		applyFromUrl();
		window.addEventListener("popstate", applyFromUrl);
		return () => window.removeEventListener("popstate", applyFromUrl);
	}, []);

	function updateQuery(nextQuery: string) {
		setQuery(nextQuery);
		syncQueryToUrl(nextQuery);
	}

	useEffect(() => {
		const root = rootRef.current;
		if (!root) return;

		const normalizedQuery = normalizeText(query.trim());
		const cards = Array.from(
			root.querySelectorAll<HTMLElement>("[data-resource-search]"),
		);
		let visible = 0;

		for (const card of cards) {
			const matches =
				!normalizedQuery ||
				normalizeText(card.dataset.resourceSearch ?? "").includes(
					normalizedQuery,
				);
			card.hidden = !matches;
			card.setAttribute("aria-hidden", String(!matches));
			if (!matches) continue;

			for (const number of card.querySelectorAll("[data-resource-number]")) {
				number.textContent = String(visible + 1).padStart(2, "0");
			}
			visible += 1;
		}

		const noResultsMessage = root.querySelector<HTMLElement>(
			"[data-no-results]",
		);
		if (noResultsMessage) noResultsMessage.hidden = visible > 0;
	}, [query]);

	return (
		<div ref={rootRef}>
			<form
				role="search"
				onSubmit={(event) => event.preventDefault()}
				className="mb-10"
			>
				<label htmlFor="resource-search" className="u-label text-accent">
					{label}
				</label>
				<div className="border-rule relative mt-3 flex items-center border-y bg-surface-inset">
					<Search
						aria-hidden
						size={18}
						strokeWidth={1.5}
						strokeLinecap="square"
						strokeLinejoin="miter"
						className="text-text-dim ml-4 shrink-0"
					/>
					<input
						id="resource-search"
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
							className="text-text-dim hover:text-accent mr-3 inline-flex shrink-0 p-2 transition-colors duration-200"
						>
							<X
								aria-hidden
								size={16}
								strokeWidth={1.5}
								strokeLinecap="square"
								strokeLinejoin="miter"
							/>
						</button>
					) : null}
				</div>
			</form>

			{children}

			<p
				data-no-results
				hidden
				className="text-body text-text-secondary mt-16 md:mt-20"
			>
				{noResults}
			</p>
		</div>
	);
}
