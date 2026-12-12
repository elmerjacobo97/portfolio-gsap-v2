"use client";

import { useEffect, useRef } from "react";

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };

const LEVEL_OPACITY = [
	"opacity-10",
	"opacity-30",
	"opacity-50",
	"opacity-75",
	"opacity-100",
];

export function GithubContributionChart({
	days,
	firstWeekday,
	weeks,
	label,
}: {
	days: Day[];
	firstWeekday: number;
	weeks: number;
	label: string;
}) {
	const scrollRef = useRef<HTMLDivElement>(null);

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

	return (
		<div
			ref={scrollRef}
			role="img"
			aria-label={label}
			className="mt-6 overflow-x-auto pb-2"
		>
			<div
				style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` }}
				className="grid min-w-[40rem] grid-flow-col grid-rows-7 gap-[3px]"
			>
				{days.map((day, index) => (
					<span
						key={day.date}
						title={`${day.date}: ${day.count}`}
						style={index === 0 ? { gridRowStart: firstWeekday + 1 } : undefined}
						className={`bg-accent-fill block aspect-square ${LEVEL_OPACITY[day.level]}`}
					/>
				))}
			</div>
		</div>
	);
}
