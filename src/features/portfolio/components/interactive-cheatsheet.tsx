"use client";

import { Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

import { normalizeText } from "@/shared/lib/text";

export function InteractiveCheatsheet({
	html,
	labels,
}: {
	html: string;
	labels: {
		filterLabel: string;
		filterPlaceholder: string;
		clearLabel: string;
		noResults: string;
		copyHint: string;
		copied: string;
	};
}) {
	const bodyRef = useRef<HTMLDivElement>(null);
	const buttonTimersRef = useRef(new WeakMap<HTMLButtonElement, number>());
	const [query, setQuery] = useState("");

	useEffect(() => {
		const container = bodyRef.current;
		if (!container) return;

		const needle = normalizeText(query.trim());
		const sections = Array.from(container.querySelectorAll<HTMLElement>("section"));
		const standaloneTips = Array.from(
			container.querySelectorAll<HTMLElement>(".col > .tip"),
		);

		let totalVisible = 0;

		for (const section of sections) {
			const headingText = normalizeText(
				section.querySelector("h2")?.textContent ?? "",
			);
			const sectionMatchesHeading = Boolean(needle) && headingText.includes(needle);
			const entries = Array.from(
				section.querySelectorAll<HTMLElement>(
					":scope > .row, :scope > .step, :scope > .cs-pre-wrap, :scope > .facts, :scope > .group",
				),
			);

			let visibleInSection = 0;
			for (const entry of entries) {
				const matches =
					!needle ||
					sectionMatchesHeading ||
					normalizeText(entry.textContent ?? "").includes(needle);
				entry.hidden = !matches;
				if (matches) visibleInSection += 1;
			}

			// Show/hide h3 subheadings when filtering.
			for (const subheading of section.querySelectorAll<HTMLElement>(":scope > h3")) {
				if (!needle || sectionMatchesHeading) {
					subheading.hidden = false;
					continue;
				}
				let next = subheading.nextElementSibling as HTMLElement | null;
				let hasVisibleFollowing = false;
				while (next && next.tagName !== "H3") {
					if (!next.hidden && !next.classList.contains("fine")) {
						hasVisibleFollowing = true;
						break;
					}
					next = next.nextElementSibling as HTMLElement | null;
				}
				subheading.hidden = !hasVisibleFollowing;
			}

			for (const fine of section.querySelectorAll<HTMLElement>(":scope > p.fine")) {
				fine.hidden = Boolean(needle) && !sectionMatchesHeading && visibleInSection === 0;
			}

			const showSection = !needle || sectionMatchesHeading || visibleInSection > 0;
			section.hidden = !showSection;
			if (showSection) totalVisible += 1;
		}

		for (const tip of standaloneTips) {
			const matches =
				!needle || normalizeText(tip.textContent ?? "").includes(needle);
			tip.hidden = !matches;
			if (matches) totalVisible += 1;
		}

		for (const col of container.querySelectorAll<HTMLElement>(".col")) {
			const hasVisibleChild = Array.from(
				col.querySelectorAll<HTMLElement>(":scope > section, :scope > .tip"),
			).some((el) => !el.hidden);
			col.hidden = !hasVisibleChild;
		}

		for (const page of container.querySelectorAll<HTMLElement>(".page")) {
			const hasVisibleChild = Array.from(
				page.querySelectorAll<HTMLElement>("section, .col > .tip"),
			).some((el) => !el.hidden);
			page.hidden = !hasVisibleChild;
		}

		const noResultsEl = container.parentElement?.querySelector<HTMLElement>(
			"[data-cs-no-results]",
		);
		if (noResultsEl) noResultsEl.hidden = totalVisible > 0;
	}, [query]);

	async function handleClick(event: React.MouseEvent<HTMLDivElement>) {
		const target = (event.target as HTMLElement | null)?.closest<HTMLButtonElement>(
			"button[data-copy]",
		);
		if (!target) return;

		const text = target.dataset.copy;
		if (!text) return;

		try {
			await navigator.clipboard.writeText(text);
			const timers = buttonTimersRef.current;
			const previous = timers.get(target);
			if (previous !== undefined) window.clearTimeout(previous);

			target.dataset.copied = "true";

			const preview = text.length > 56 ? `${text.slice(0, 56)}…` : text;
			toast.success(labels.copied, {
				id: "cheatsheet-copy",
				description: preview,
				duration: 1800,
			});

			timers.set(
				target,
				window.setTimeout(() => {
					delete target.dataset.copied;
					timers.delete(target);
				}, 1600),
			);
		} catch {
			toast.error(labels.copyHint, { id: "cheatsheet-copy", duration: 2200 });
		}
	}

	return (
		<div>
			<div className="mb-10">
				<div className="flex flex-wrap items-center justify-between gap-3">
					<label htmlFor="cheatsheet-filter" className="u-label text-accent">
						{labels.filterLabel}
					</label>
					<p className="u-label text-text-dim">{labels.copyHint}</p>
				</div>

				<div className="border-rule bg-surface-inset focus-within:border-accent relative mt-3 flex items-center rounded-xl border transition-colors duration-200">
					<Search
						aria-hidden
						size={18}
						strokeWidth={1.75}
						className="text-text-dim ml-4 shrink-0"
					/>
					<input
						id="cheatsheet-filter"
						value={query}
						onChange={(event) => setQuery(event.target.value)}
						placeholder={labels.filterPlaceholder}
						className="text-body text-text placeholder:text-text-dim min-h-12 min-w-0 flex-1 bg-transparent px-3 py-3 outline-none"
					/>
					{query ? (
						<button
							type="button"
							onClick={() => setQuery("")}
							aria-label={labels.clearLabel}
							className="text-text-dim hover:text-accent hover:bg-surface-raised mr-2 inline-flex shrink-0 rounded-lg p-2 transition-colors duration-200"
						>
							<X aria-hidden size={16} strokeWidth={1.75} />
						</button>
					) : null}
				</div>
			</div>

			<div
				ref={bodyRef}
				onClick={handleClick}
				className="cheatsheet-body"
				dangerouslySetInnerHTML={{ __html: html }}
			/>

			<p
				data-cs-no-results
				hidden
				className="text-body text-text-secondary mt-12"
			>
				{labels.noResults}
			</p>
		</div>
	);
}
