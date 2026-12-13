"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionary";
import { cn } from "@/shared/lib/cn";
import type { ContributionDay } from "../services/github";

const LEVEL_OPACITY = [
	"opacity-10",
	"opacity-30",
	"opacity-50",
	"opacity-75",
	"opacity-100",
] as const;

type HoveredCell = {
	day: ContributionDay;
	weekIndex: number;
	x: number;
	y: number;
};

export function GithubContributionChart({
	days,
	firstWeekday,
	weeks,
	locale,
	labels,
}: {
	days: ContributionDay[];
	firstWeekday: number;
	weeks: number;
	locale: Locale;
	labels: Dictionary["about"]["activity"]["chart"];
}) {
	const wrapperRef = useRef<HTMLDivElement>(null);
	const scrollRef = useRef<HTMLDivElement>(null);
	const [selectedDay, setSelectedDay] = useState<ContributionDay | null>(
		days[days.length - 1] ?? null,
	);
	const [hoveredCell, setHoveredCell] = useState<HoveredCell | null>(null);

	const updateHoveredCell = (
		element: HTMLButtonElement,
		day: ContributionDay,
		weekIndex: number,
	) => {
		const wrapper = wrapperRef.current;
		if (!wrapper) return;
		const cellRect = element.getBoundingClientRect();
		const wrapperRect = wrapper.getBoundingClientRect();
		setHoveredCell({
			day,
			weekIndex,
			x: cellRect.left - wrapperRect.left + cellRect.width / 2,
			y: cellRect.top - wrapperRect.top,
		});
	};

	useEffect(() => {
		const container = scrollRef.current;
		if (!container) return;

		const scrollToLatest = () => {
			container.scrollLeft = container.scrollWidth;
		};
		const frame = window.requestAnimationFrame(scrollToLatest);
		window.addEventListener("resize", scrollToLatest);

		return () => {
			window.cancelAnimationFrame(frame);
			window.removeEventListener("resize", scrollToLatest);
		};
	}, [days.length]);

	const dateFormatter = useMemo(
		() =>
			new Intl.DateTimeFormat(locale, {
				weekday: "short",
				day: "numeric",
				month: "short",
				year: "numeric",
				timeZone: "UTC",
			}),
		[locale],
	);

	const monthMarkers = useMemo(() => {
		const monthFormatter = new Intl.DateTimeFormat(locale, {
			month: "short",
			timeZone: "UTC",
		});
		const markers: { weekIndex: number; label: string }[] = [];
		let lastMonth = "";

		days.forEach((day, index) => {
			const ym = day.date.slice(0, 7);
			if (ym === lastMonth) return;
			lastMonth = ym;

			const weekIndex = Math.floor((firstWeekday + index) / 7);
			const prev = markers[markers.length - 1];
			if (prev && weekIndex - prev.weekIndex < 3) return;

			const raw = monthFormatter
				.format(new Date(`${day.date}T00:00:00Z`))
				.replace(/\.$/, "");
			markers.push({
				weekIndex,
				label: raw.charAt(0).toUpperCase() + raw.slice(1),
			});
		});

		return markers;
	}, [days, firstWeekday, locale]);

	const formatDayLabel = (day: ContributionDay) =>
		dateFormatter.format(new Date(`${day.date}T00:00:00Z`));

	const formatCountText = (count: number) => {
		if (count === 0) return labels.noContributions;
		return `${count} ${
			count === 1 ? labels.contributionSingular : labels.contributionPlural
		}`;
	};

	const selectedCount = selectedDay?.count ?? 0;

	return (
		<div>
			<div className="mb-4 flex min-h-6 flex-wrap items-baseline justify-between gap-2">
				{selectedDay ? (
					<p className="u-meta text-text-secondary tabular-nums">
						<span className="text-accent">{formatDayLabel(selectedDay)}</span>
						<span aria-hidden className="text-outline mx-2">
							·
						</span>
						<span className="text-text">{selectedCount}</span>{" "}
						{selectedCount === 1
							? labels.contributionSingular
							: labels.contributionPlural}
					</p>
				) : (
					<p className="u-label text-text-dim">{labels.hoverHint}</p>
				)}

				<div
					aria-hidden
					className="u-label text-text-dim flex items-center gap-1.5"
				>
					<span>{labels.less}</span>
					{LEVEL_OPACITY.map((opacityClass, index) => (
						<span
							key={index}
							className={cn(
								"bg-accent-fill inline-block size-2.5 rounded-[2px]",
								opacityClass,
							)}
						/>
					))}
					<span>{labels.more}</span>
				</div>
			</div>

			<div
				ref={wrapperRef}
				className="relative"
				onMouseLeave={() => setHoveredCell(null)}
			>
				{hoveredCell && (
					<div
						role="status"
						aria-live="polite"
						style={{
							left: hoveredCell.x,
							top: hoveredCell.y,
						}}
						className={cn(
							"border-rule-strong bg-surface-raised pointer-events-none absolute z-20 hidden w-max -translate-y-[calc(100%+8px)] rounded-lg border px-2.5 py-1.5 shadow-lg sm:block",
							hoveredCell.weekIndex <= 4
								? "-translate-x-1"
								: hoveredCell.weekIndex >= weeks - 5
									? "-translate-x-[calc(100%-4px)]"
									: "-translate-x-1/2",
						)}
					>
						<p className="u-label text-accent">
							{formatDayLabel(hoveredCell.day)}
						</p>
						<p className="u-meta text-text mt-0.5 tabular-nums">
							{formatCountText(hoveredCell.day.count)}
						</p>
					</div>
				)}

				<div
					ref={scrollRef}
					role="group"
					aria-label={labels.heatmapAria}
					className="overflow-x-auto pb-1"
				>
					<div className="min-w-[42rem] lg:min-w-0">
						<div
							aria-hidden
							style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` }}
							className="mb-2 grid gap-[3px]"
						>
							{monthMarkers.map((marker) => (
								<span
									key={`${marker.weekIndex}-${marker.label}`}
									style={{ gridColumnStart: marker.weekIndex + 1 }}
									className="font-mono text-[10px] uppercase text-text-dim whitespace-nowrap"
								>
									{marker.label}
								</span>
							))}
						</div>

						<div
							style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` }}
							className="grid grid-flow-col grid-rows-7 gap-[3px]"
						>
							{days.map((day, index) => {
								const isSelected = selectedDay?.date === day.date;
								const weekIndex = Math.floor((firstWeekday + index) / 7);

								return (
									<button
										key={day.date}
										type="button"
										aria-label={`${formatDayLabel(day)}: ${formatCountText(day.count)}`}
										onMouseEnter={(event) => {
											setSelectedDay(day);
											updateHoveredCell(event.currentTarget, day, weekIndex);
										}}
										onFocus={(event) => {
											setSelectedDay(day);
											updateHoveredCell(event.currentTarget, day, weekIndex);
										}}
										onBlur={() => setHoveredCell(null)}
										onClick={() => setSelectedDay(day)}
										style={
											index === 0 ? { gridRowStart: firstWeekday + 1 } : undefined
										}
										className={cn(
											"bg-accent-fill block aspect-square w-full cursor-pointer rounded-[2px] transition-transform duration-150 focus-visible:outline-1 focus-visible:outline-offset-1",
											LEVEL_OPACITY[day.level],
											isSelected &&
												"ring-1 ring-text ring-offset-1 ring-offset-surface",
										)}
									/>
								);
							})}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
