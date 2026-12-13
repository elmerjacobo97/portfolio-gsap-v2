"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";

import { ArrowLink } from "@/shared/components/ui/arrow-link";
import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionary";
import { cn } from "@/shared/lib/cn";
import { MOTION_EASE } from "@/shared/lib/motion";
import type { GithubActivityData } from "../services/github";
import { GithubContributionChart } from "./github-contribution-chart";
import { GithubLanguagesBar } from "./github-languages-bar";
import { GithubMonthlyChart } from "./github-monthly-chart";

type ChartView = "trend" | "calendar";

export function GithubActivityPanel({
	data,
	profileUrl,
	locale,
	dict,
}: {
	data: GithubActivityData;
	profileUrl?: string;
	locale: Locale;
	dict: Dictionary["about"]["activity"];
}) {
	const [view, setView] = useState<ChartView>("trend");
	const reduced = useReducedMotion();

	const peakLabel = useMemo(() => {
		const date = new Date(
			Date.UTC(data.stats.peakMonth.year, data.stats.peakMonth.month - 1, 1),
		);
		const raw = new Intl.DateTimeFormat(locale, {
			month: "short",
			year: "2-digit",
			timeZone: "UTC",
		})
			.format(date)
			.replace(/\.$/, "");
		return raw.charAt(0).toUpperCase() + raw.slice(1);
	}, [data.stats.peakMonth, locale]);

	const kpis = [
		{
			label: dict.stats.total,
			value: String(data.stats.total),
		},
		{
			label: dict.stats.activeDays,
			value: String(data.stats.activeDays),
		},
		{
			label: dict.stats.bestStreak,
			value: `${data.stats.bestStreak} ${dict.stats.daysUnit}`,
		},
		{
			label: dict.stats.peakMonth,
			value: `${peakLabel} · ${data.stats.peakMonth.count}`,
		},
	];

	return (
		<div className="surface-sheen border-rule bg-surface-inset relative overflow-hidden rounded-2xl border p-6 sm:p-8 lg:p-10">
			<div className="flex flex-wrap items-center justify-between gap-4">
				<div>
					<p className="u-label text-accent">{dict.label}</p>
					<p className="text-body text-text-secondary mt-1.5 tabular-nums">
						<span className="text-text font-medium">{data.stats.total}</span>{" "}
						{dict.summary}
					</p>
				</div>

				<div
					role="tablist"
					aria-label={dict.label}
					className="border-rule bg-surface inline-flex rounded-lg border p-1"
				>
					{(["trend", "calendar"] as const).map((tabKey) => {
						const selected = view === tabKey;
						return (
							<button
								key={tabKey}
								type="button"
								role="tab"
								aria-selected={selected}
								onClick={() => setView(tabKey)}
								className={cn(
									"u-meta cursor-pointer rounded-md px-3.5 py-2 transition-colors duration-200",
									selected
										? "bg-accent-fill text-on-accent"
										: "text-text-dim hover:text-text",
								)}
							>
								{dict.tabs[tabKey]}
							</button>
						);
					})}
				</div>
			</div>

			<dl className="border-rule bg-surface divide-rule mt-6 grid grid-cols-2 divide-y overflow-hidden rounded-xl border sm:grid-cols-4 sm:divide-x sm:divide-y-0">
				{kpis.map((kpi) => (
					<div key={kpi.label} className="flex flex-col gap-1 px-4 py-3.5">
						<dt className="u-label text-text-dim">{kpi.label}</dt>
						<dd className="text-h3 u-wide text-accent tabular-nums">
							{kpi.value}
						</dd>
					</div>
				))}
			</dl>

			<div className="border-rule bg-surface mt-6 rounded-xl border p-4 sm:p-6">
				<AnimatePresence mode="wait" initial={false}>
					<m.div
						key={view}
						initial={reduced ? false : { opacity: 0, y: 6 }}
						animate={{ opacity: 1, y: 0 }}
						exit={reduced ? undefined : { opacity: 0 }}
						transition={{ duration: 0.22, ease: MOTION_EASE }}
					>
						{view === "trend" ? (
							<GithubMonthlyChart
								monthly={data.monthly}
								peakKey={data.stats.peakMonth.key}
								totalContributions={data.stats.total}
								locale={locale}
								labels={dict.chart}
							/>
						) : (
							<GithubContributionChart
								days={data.days}
								firstWeekday={data.firstWeekday}
								weeks={data.weeks}
								locale={locale}
								labels={dict.chart}
							/>
						)}
					</m.div>
				</AnimatePresence>
			</div>

			{data.languages && (
				<GithubLanguagesBar
					totalRepos={data.languages.totalRepos}
					items={data.languages.items}
					labels={dict.languages}
					ofTotalShort={dict.chart.ofTotalShort}
				/>
			)}

			<div className="mt-6 flex flex-wrap items-center justify-between gap-4">
				{profileUrl ? (
					<ArrowLink href={profileUrl} external tone="outline" className="u-meta">
						{dict.cta}
					</ArrowLink>
				) : (
					<span />
				)}
				<p className="u-label text-text-dim">{dict.updatedHint}</p>
			</div>
		</div>
	);
}
