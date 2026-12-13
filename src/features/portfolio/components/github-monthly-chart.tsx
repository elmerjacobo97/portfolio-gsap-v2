"use client";

import { useId, useMemo, useState } from "react";
import { m, useReducedMotion } from "framer-motion";

import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionary";
import { cn } from "@/shared/lib/cn";
import { MOTION_EASE } from "@/shared/lib/motion";
import type { MonthlyContribution } from "../services/github";

const SVG_WIDTH = 720;
const SVG_HEIGHT = 220;
const PAD_LEFT = 42;
const PAD_RIGHT = 16;
const PAD_TOP = 18;
const PAD_BOTTOM = 32;
const PLOT_WIDTH = SVG_WIDTH - PAD_LEFT - PAD_RIGHT;
const PLOT_HEIGHT = SVG_HEIGHT - PAD_TOP - PAD_BOTTOM;

function roundAxisMax(value: number): number {
	if (value <= 10) return 10;
	const magnitude = Math.pow(10, Math.floor(Math.log10(value)));
	const step = magnitude / 2;
	return Math.ceil(value / step) * step;
}

export function GithubMonthlyChart({
	monthly,
	peakKey,
	totalContributions,
	locale,
	labels,
}: {
	monthly: MonthlyContribution[];
	peakKey: string;
	totalContributions: number;
	locale: Locale;
	labels: Dictionary["about"]["activity"]["chart"];
}) {
	const gradientId = useId();
	const reduced = useReducedMotion();
	const [activeKey, setActiveKey] = useState<string>(
		peakKey || monthly[monthly.length - 1]?.key || "",
	);
	const [hoveredKey, setHoveredKey] = useState<string | null>(null);

	const shortMonthFormatter = useMemo(
		() =>
			new Intl.DateTimeFormat(locale, {
				month: "short",
				timeZone: "UTC",
			}),
		[locale],
	);

	const fullMonthFormatter = useMemo(
		() =>
			new Intl.DateTimeFormat(locale, {
				month: "long",
				year: "numeric",
				timeZone: "UTC",
			}),
		[locale],
	);

	const maxCount = Math.max(1, ...monthly.map((item) => item.count));
	const axisMax = roundAxisMax(maxCount);
	const slotWidth = PLOT_WIDTH / Math.max(1, monthly.length);
	const barWidth = Math.min(28, slotWidth * 0.44);

	const points = monthly.map((item, index) => {
		const cx = PAD_LEFT + slotWidth * index + slotWidth / 2;
		const barHeight = (item.count / axisMax) * PLOT_HEIGHT;
		const y = PAD_TOP + PLOT_HEIGHT - barHeight;
		return { item, index, cx, y, barHeight };
	});

	const linePath = points
		.map((point, index) => `${index === 0 ? "M" : "L"} ${point.cx} ${point.y}`)
		.join(" ");

	const areaPath =
		points.length > 0
			? `${linePath} L ${points[points.length - 1].cx} ${PAD_TOP + PLOT_HEIGHT} L ${points[0].cx} ${PAD_TOP + PLOT_HEIGHT} Z`
			: "";

	const activePoint =
		points.find((p) => p.item.key === activeKey) ?? points[points.length - 1];
	const hoveredPoint = hoveredKey
		? (points.find((p) => p.item.key === hoveredKey) ?? null)
		: null;

	const gridTicks = [0, 0.5, 1].map((ratio) => ({
		value: Math.round(axisMax * ratio),
		y: PAD_TOP + PLOT_HEIGHT - PLOT_HEIGHT * ratio,
	}));

	const formatMonthLabel = (year: number, month: number, full = false) => {
		const date = new Date(Date.UTC(year, month - 1, 1));
		const raw = full
			? fullMonthFormatter.format(date)
			: shortMonthFormatter.format(date).replace(/\.$/, "");
		return raw.charAt(0).toUpperCase() + raw.slice(1);
	};

	const activeCount = activePoint?.item.count ?? 0;
	const unitLabel =
		activeCount === 1
			? labels.contributionSingular
			: labels.contributionPlural;

	const sharePercent = (count: number) =>
		totalContributions > 0 ? Math.round((count / totalContributions) * 100) : 0;

	return (
		<div>
			<div className="mb-4 flex min-h-6 flex-wrap items-baseline justify-between gap-2">
				{activePoint ? (
					<p className="u-meta text-text-secondary tabular-nums">
						<span className="text-accent">
							{formatMonthLabel(
								activePoint.item.year,
								activePoint.item.month,
								true,
							)}
						</span>
						<span aria-hidden className="text-outline mx-2">
							·
						</span>
						<span className="text-text">{activeCount}</span> {unitLabel}
						<span className="text-text-dim hidden sm:inline">
							{" "}
							· {activePoint.item.activeDays} {labels.activeDaysShort}
						</span>
					</p>
				) : (
					<p className="u-label text-text-dim">{labels.hoverHint}</p>
				)}
			</div>

			<div
				className="relative"
				onMouseLeave={() => setHoveredKey(null)}
			>
				{hoveredPoint && (
					<div
						role="status"
						aria-live="polite"
						style={{
							left: `${(hoveredPoint.cx / SVG_WIDTH) * 100}%`,
							top: `${Math.max(8, (hoveredPoint.y / SVG_HEIGHT) * 100)}%`,
						}}
						className={cn(
							"border-rule-strong bg-surface-raised pointer-events-none absolute z-20 hidden w-max max-w-56 -translate-y-[calc(100%+12px)] rounded-lg border px-3 py-2 shadow-lg sm:block",
							hoveredPoint.index <= 1
								? "-translate-x-2"
								: hoveredPoint.index >= points.length - 2
									? "-translate-x-[calc(100%-8px)]"
									: "-translate-x-1/2",
						)}
					>
						<div className="flex items-baseline justify-between gap-3">
							<span className="u-label text-accent">
								{formatMonthLabel(
									hoveredPoint.item.year,
									hoveredPoint.item.month,
									true,
								)}
							</span>
							<span className="u-label text-text-dim tabular-nums">
								{sharePercent(hoveredPoint.item.count)}% {labels.ofYearShort}
							</span>
						</div>
						<p className="text-body text-text mt-1 font-medium tabular-nums">
							{hoveredPoint.item.count}{" "}
							<span className="text-text-secondary font-normal">
								{hoveredPoint.item.count === 1
									? labels.contributionSingular
									: labels.contributionPlural}
							</span>
						</p>
						<p className="u-label text-text-dim mt-1 tabular-nums">
							{hoveredPoint.item.activeDays} {labels.activeDaysShort} ·{" "}
							{labels.dayPeakShort}: {hoveredPoint.item.maxDay}
						</p>
					</div>
				)}

				<svg
					viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
					role="img"
					aria-label={labels.monthlyAria}
					className="h-auto w-full select-none overflow-visible"
				>
					<defs>
						<linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
							<stop
								offset="0%"
								stopColor="var(--color-accent-fill)"
								stopOpacity="0.2"
							/>
							<stop
								offset="100%"
								stopColor="var(--color-accent-fill)"
								stopOpacity="0"
							/>
						</linearGradient>
					</defs>

					{gridTicks.map((tick) => (
						<g key={tick.value}>
							<line
								x1={PAD_LEFT}
								y1={tick.y}
								x2={SVG_WIDTH - PAD_RIGHT}
								y2={tick.y}
								stroke="var(--color-rule)"
								strokeWidth="1"
								strokeDasharray={tick.value === 0 ? undefined : "2 4"}
							/>
							<text
								x={PAD_LEFT - 10}
								y={tick.y + 3.5}
								textAnchor="end"
								fill="var(--color-text-dim)"
								className="font-mono text-[10px] tabular-nums"
							>
								{tick.value}
							</text>
						</g>
					))}

					{areaPath && <path d={areaPath} fill={`url(#${gradientId})`} />}

					{linePath && (
						<path
							d={linePath}
							fill="none"
							stroke="var(--color-accent)"
							strokeWidth="1.5"
							strokeOpacity="0.55"
							strokeLinejoin="round"
							strokeLinecap="round"
						/>
					)}

					{points.map(({ item, cx, y, barHeight }, index) => {
						const isActive = activePoint?.item.key === item.key;
						const monthShort = formatMonthLabel(item.year, item.month);
						const monthFull = formatMonthLabel(item.year, item.month, true);
						const countText =
							item.count === 1
								? labels.contributionSingular
								: labels.contributionPlural;
						const visibleBarHeight = Math.max(
							item.count > 0 ? 3 : 0,
							barHeight,
						);
						const visibleBarY = PAD_TOP + PLOT_HEIGHT - visibleBarHeight;

						return (
							<g
								key={item.key}
								tabIndex={0}
								role="button"
								aria-pressed={isActive}
								aria-label={`${monthFull}: ${item.count} ${countText}`}
								onMouseEnter={() => {
									setActiveKey(item.key);
									setHoveredKey(item.key);
								}}
								onFocus={() => {
									setActiveKey(item.key);
									setHoveredKey(item.key);
								}}
								onBlur={() => setHoveredKey(null)}
								onClick={() => setActiveKey(item.key)}
								onKeyDown={(event) => {
									if (event.key === "Enter" || event.key === " ") {
										event.preventDefault();
										setActiveKey(item.key);
									}
								}}
								className="cursor-pointer outline-none"
							>
								{/* Generous transparent hit target for touch and pointer accuracy. */}
								<rect
									x={PAD_LEFT + slotWidth * index}
									y={PAD_TOP}
									width={slotWidth}
									height={PLOT_HEIGHT + PAD_BOTTOM}
									fill="transparent"
								/>

								{isActive && (
									<line
										x1={cx}
										y1={PAD_TOP}
										x2={cx}
										y2={PAD_TOP + PLOT_HEIGHT}
										stroke="var(--color-rule-strong)"
										strokeWidth="1"
										strokeDasharray="2 3"
									/>
								)}

								{visibleBarHeight > 0 &&
									(reduced ? (
										<rect
											x={cx - barWidth / 2}
											y={visibleBarY}
											width={barWidth}
											height={visibleBarHeight}
											rx={4}
											fill="var(--color-accent-fill)"
											fillOpacity={isActive ? 0.92 : 0.34}
										/>
									) : (
										<m.rect
											x={cx - barWidth / 2}
											width={barWidth}
											rx={4}
											fill="var(--color-accent-fill)"
											initial={{
												y: PAD_TOP + PLOT_HEIGHT,
												height: 0,
												fillOpacity: 0.25,
											}}
											animate={{
												y: visibleBarY,
												height: visibleBarHeight,
												fillOpacity: isActive ? 0.92 : 0.34,
											}}
											transition={{
												duration: 0.45,
												delay: index * 0.02,
												ease: MOTION_EASE,
											}}
										/>
									))}

								<circle
									cx={cx}
									cy={y}
									r={isActive ? 4 : 2.5}
									fill={
										isActive ? "var(--color-accent)" : "var(--color-surface)"
									}
									stroke="var(--color-accent)"
									strokeWidth="1.5"
								/>

								<text
									x={cx}
									y={SVG_HEIGHT - 8}
									textAnchor="middle"
									fill={
										isActive ? "var(--color-accent)" : "var(--color-text-dim)"
									}
									className="font-mono text-[10px] uppercase"
								>
									{monthShort}
								</text>
							</g>
						);
					})}
				</svg>
			</div>
		</div>
	);
}
