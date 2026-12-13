"use client";

import { useState } from "react";
import { m, useReducedMotion } from "framer-motion";

import type { Locale } from "@/shared/i18n/config";
import { t } from "@/shared/i18n/t";
import { cn } from "@/shared/lib/cn";
import { MOTION_EASE } from "@/shared/lib/motion";
import type { Service } from "../data/services";

const BAR_TONES = [
	"bg-accent-fill opacity-60",
	"bg-accent-fill opacity-80",
	"bg-accent-fill opacity-90",
	"bg-accent-fill opacity-100",
] as const;

export function ServiceTimeline({
	timeline,
	label,
	weekPrefix,
	locale,
	isSizer = false,
}: {
	timeline: Service["timeline"];
	label: string;
	weekPrefix: string;
	locale: Locale;
	isSizer?: boolean;
}) {
	const [activeIndex, setActiveIndex] = useState(0);
	const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
	const reduced = useReducedMotion();

	const weekNumbers = Array.from(
		{ length: timeline.totalWeeks },
		(_, index) => index + 1,
	);
	const activePhase = timeline.phases[activeIndex] ?? timeline.phases[0];
	const hoveredPhase =
		hoveredIndex !== null ? timeline.phases[hoveredIndex] : null;

	return (
		<div className="border-rule bg-surface mt-6 rounded-xl border p-4 sm:p-5">
			<div className="flex flex-wrap items-baseline justify-between gap-2">
				<p className="u-label text-accent">{label}</p>
				<p className="u-meta text-text tabular-nums">
					{t(timeline.duration, locale)}
				</p>
			</div>

			<div
				className="relative mt-4"
				onMouseLeave={() => {
					if (!isSizer) setHoveredIndex(null);
				}}
			>
				{!isSizer && hoveredPhase && (
					<div
						role="status"
						aria-live="polite"
						style={{
							left: `${Math.min(
								82,
								Math.max(
									28,
									((hoveredPhase.start + hoveredPhase.span / 2) /
										timeline.totalWeeks) *
										100,
								),
							)}%`,
						}}
						className="border-rule-strong bg-surface-raised pointer-events-none absolute -top-2 z-20 hidden w-max max-w-64 -translate-x-1/2 -translate-y-full rounded-lg border px-3 py-2 shadow-lg sm:block"
					>
						<p className="u-label text-accent">
							{t(hoveredPhase.weekRange, locale)} ·{" "}
							{t(hoveredPhase.label, locale)}
						</p>
						<p className="text-text-secondary mt-1 text-xs leading-relaxed">
							{t(hoveredPhase.detail, locale)}
						</p>
					</div>
				)}

				<div className="mb-2 grid grid-cols-[minmax(6.75rem,8.5rem)_1fr] items-center gap-3">
					<span aria-hidden />
					<div
						style={{
							gridTemplateColumns: `repeat(${timeline.totalWeeks}, minmax(0, 1fr))`,
						}}
						className="grid"
					>
						{weekNumbers.map((week) => (
							<span
								key={week}
								className="u-label text-text-dim border-rule/60 border-l pl-1.5 text-[10px] tabular-nums"
							>
								{weekPrefix}
								{week}
							</span>
						))}
					</div>
				</div>

				<div className="space-y-2">
					{timeline.phases.map((phase, index) => {
						const isActive = index === activeIndex;
						const leftPct = (phase.start / timeline.totalWeeks) * 100;
						const widthPct = (phase.span / timeline.totalWeeks) * 100;
						const toneClass = BAR_TONES[index] ?? BAR_TONES[3];

						const rowContent = (
							<>
								<span
									className={cn(
										"truncate text-left text-[0.8125rem] transition-colors duration-200",
										isActive && !isSizer
											? "text-text font-medium"
											: "text-text-secondary",
									)}
								>
									{t(phase.label, locale)}
								</span>

								<span className="bg-surface-inset/70 border-rule/70 relative block h-3 overflow-hidden rounded-sm border">
									{isSizer || reduced ? (
										<span
											style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
											className={cn(
												"absolute inset-y-0 block rounded-[2px]",
												toneClass,
											)}
										/>
									) : (
										<m.span
											initial={{ scaleX: 0 }}
											animate={{ scaleX: 1 }}
											transition={{
												duration: 0.35,
												delay: index * 0.05,
												ease: MOTION_EASE,
											}}
											style={{
												left: `${leftPct}%`,
												width: `${widthPct}%`,
												transformOrigin: "left center",
											}}
											className={cn(
												"absolute inset-y-0 block rounded-[2px] transition-opacity duration-200",
												toneClass,
												hoveredIndex !== null &&
													hoveredIndex !== index &&
													"opacity-30!",
											)}
										/>
									)}
								</span>
							</>
						);

						if (isSizer) {
							return (
								<div
									key={t(phase.label, locale)}
									className="grid grid-cols-[minmax(6.75rem,8.5rem)_1fr] items-center gap-3 py-0.5"
								>
									{rowContent}
								</div>
							);
						}

						return (
							<button
								key={t(phase.label, locale)}
								type="button"
								aria-pressed={isActive}
								onMouseEnter={() => {
									setActiveIndex(index);
									setHoveredIndex(index);
								}}
								onFocus={() => {
									setActiveIndex(index);
									setHoveredIndex(index);
								}}
								onBlur={() => setHoveredIndex(null)}
								onClick={() => setActiveIndex(index)}
								className="grid w-full cursor-pointer grid-cols-[minmax(6.75rem,8.5rem)_1fr] items-center gap-3 rounded-md py-0.5 text-left outline-none focus-visible:outline-1 focus-visible:outline-offset-2"
							>
								{rowContent}
							</button>
						);
					})}
				</div>
			</div>

			{activePhase && (
				<p className="border-rule/70 text-text-secondary mt-3.5 border-t pt-2.5 text-xs leading-relaxed">
					<span className="font-mono text-[11px] uppercase tracking-wider text-accent">
						{t(activePhase.weekRange, locale)}
					</span>
					<span aria-hidden className="text-outline mx-2">
						·
					</span>
					{t(activePhase.detail, locale)}
				</p>
			)}
		</div>
	);
}
