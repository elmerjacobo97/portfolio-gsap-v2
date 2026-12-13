"use client";

import { useState } from "react";

import type { Dictionary } from "@/shared/i18n/dictionary";
import { cn } from "@/shared/lib/cn";
import type { LanguageShare } from "../services/github";

const SEGMENT_TONES = [
	"bg-accent-fill opacity-100",
	"bg-accent-fill opacity-75",
	"bg-accent-fill opacity-55",
	"bg-accent-fill opacity-40",
	"bg-accent-fill opacity-25",
	"bg-rule-strong opacity-80",
] as const;

export function GithubLanguagesBar({
	totalRepos,
	items,
	labels,
	ofTotalShort,
}: {
	totalRepos: number;
	items: LanguageShare[];
	labels: Dictionary["about"]["activity"]["languages"];
	ofTotalShort: string;
}) {
	const [activeName, setActiveName] = useState<string | null>(null);
	const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
	const activeItem = items.find((item) => item.name === activeName) ?? null;

	const displayName = (item: LanguageShare) =>
		item.isOther ? labels.other : item.name;

	const repoUnit = (count: number) =>
		count === 1 ? labels.repoSingular : labels.reposUnit;

	const segmentOffsets = items.reduce<number[]>((acc, item, index) => {
		const prevEnd = index === 0 ? 0 : acc[index - 1] + Math.max(items[index - 1].percentage, 3);
		acc.push(prevEnd);
		return acc;
	}, []);

	const hoveredItem = hoveredIndex !== null ? items[hoveredIndex] : null;
	const hoveredCenter =
		hoveredIndex !== null && hoveredItem
			? Math.min(
					92,
					Math.max(
						8,
						segmentOffsets[hoveredIndex] +
							Math.max(hoveredItem.percentage, 3) / 2,
					),
				)
			: 50;

	return (
		<div className="border-rule mt-6 border-t pt-6">
			<div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
				<p className="u-label text-accent">{labels.label}</p>
				<p className="u-label text-text-dim min-h-[1.35em] truncate tabular-nums sm:text-right">
					{activeItem ? (
						<>
							<span className="text-text">{displayName(activeItem)}</span>
							<span aria-hidden className="text-outline mx-1.5">
								·
							</span>
							{activeItem.count} {ofTotalShort} {totalRepos} ({activeItem.percentage}
							%)
						</>
					) : (
						`${totalRepos} ${labels.reposUnit}`
					)}
				</p>
			</div>

			<div
				className="relative mt-3"
				onMouseLeave={() => {
					setActiveName(null);
					setHoveredIndex(null);
				}}
			>
				{hoveredItem && (
					<div
						role="status"
						aria-live="polite"
						style={{ left: `${hoveredCenter}%` }}
						className="border-rule-strong bg-surface-raised pointer-events-none absolute bottom-[calc(100%+8px)] z-20 hidden w-max -translate-x-1/2 rounded-lg border px-2.5 py-1.5 shadow-lg sm:block"
					>
						<p className="u-label text-accent">{displayName(hoveredItem)}</p>
						<p className="u-meta text-text mt-0.5 tabular-nums">
							{hoveredItem.count} {ofTotalShort} {totalRepos}{" "}
							{repoUnit(totalRepos)} · {hoveredItem.percentage}%
						</p>
					</div>
				)}

				<div
					role="group"
					aria-label={labels.label}
					className="bg-surface border-rule flex h-3 w-full gap-[2px] overflow-hidden rounded-md border p-[2px]"
				>
					{items.map((item, index) => {
						const isHighlighted =
							activeName === null || activeName === item.name;
						const toneClass = SEGMENT_TONES[index] ?? SEGMENT_TONES[5];

						return (
							<button
								key={item.name}
								type="button"
								aria-label={`${displayName(item)}: ${item.count} ${repoUnit(item.count)} (${item.percentage}%)`}
								onMouseEnter={() => {
									setActiveName(item.name);
									setHoveredIndex(index);
								}}
								onFocus={() => {
									setActiveName(item.name);
									setHoveredIndex(index);
								}}
								onBlur={() => {
									setActiveName(null);
									setHoveredIndex(null);
								}}
								onClick={() =>
									setActiveName((prev) =>
										prev === item.name ? null : item.name,
									)
								}
								style={{ width: `${Math.max(item.percentage, 3)}%` }}
								className={cn(
									"h-full cursor-pointer rounded-[3px] transition-opacity duration-200",
									toneClass,
									!isHighlighted && "opacity-20!",
								)}
							/>
						);
					})}
				</div>
			</div>

			<ul className="mt-3 flex flex-wrap gap-2">
				{items.map((item, index) => {
					const isSelected = activeName === item.name;
					const isDimmed = activeName !== null && !isSelected;
					const toneClass = SEGMENT_TONES[index] ?? SEGMENT_TONES[5];

					return (
						<li key={item.name}>
							<button
								type="button"
								onMouseEnter={() => setActiveName(item.name)}
								onMouseLeave={() => setActiveName(null)}
								onFocus={() => setActiveName(item.name)}
								onBlur={() => setActiveName(null)}
								onClick={() =>
									setActiveName((prev) =>
										prev === item.name ? null : item.name,
									)
								}
								className={cn(
									"border-rule bg-surface inline-flex cursor-pointer items-center gap-2 rounded-md border px-2.5 py-1 text-left transition-[border-color,opacity] duration-200",
									isSelected && "border-accent",
									isDimmed && "opacity-45",
								)}
							>
								<span
									aria-hidden
									className={cn("inline-block size-2 rounded-full", toneClass)}
								/>
								<span className="u-label text-text-secondary">
									{displayName(item)}
								</span>
								<span className="u-label text-text-dim tabular-nums">
									{item.percentage}%
								</span>
							</button>
						</li>
					);
				})}
			</ul>
		</div>
	);
}
