import { ArrowLink } from "@/shared/components/ui/arrow-link";
import { site } from "@/shared/lib/site";
import type { Dictionary } from "@/shared/i18n/dictionary";
import { GithubContributionChart } from "./github-contribution-chart";

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };

async function getContributions() {
	try {
		const res = await fetch(
			"https://github-contributions-api.jogruber.de/v4/elmerjacobo97?y=last",
			{ next: { revalidate: 86400 }, signal: AbortSignal.timeout(4000) },
		);
		if (!res.ok) return null;
		const data = (await res.json()) as {
			total: { lastYear: number };
			contributions: Day[];
		};
		return { total: data.total.lastYear, days: data.contributions };
	} catch {
		return null;
	}
}

export async function GithubActivity({ dict }: { dict: Dictionary["projects"] }) {
	const activity = await getContributions();
	if (!activity || activity.days.length === 0) return null;

	const profile = site.social.find((link) => link.label === "GitHub")?.href;
	const firstWeekday = new Date(`${activity.days[0].date}T00:00:00Z`).getUTCDay();
	const weeks = Math.ceil((firstWeekday + activity.days.length) / 7);

	return (
		<div className="border-rule mt-10 border-t pt-8">
			<div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
				<p className="u-label text-accent">{dict.activityLabel}</p>
				<p className="text-body text-text-secondary">
					<span className="text-text">{activity.total}</span> {dict.activitySummary}
				</p>
			</div>

			<GithubContributionChart
				days={activity.days}
				firstWeekday={firstWeekday}
				weeks={weeks}
				label={`${activity.total} ${dict.activitySummary}`}
			/>

			{profile && (
				<ArrowLink href={profile} external tone="outline" className="u-meta mt-5">
					{dict.activityCta}
				</ArrowLink>
			)}
		</div>
	);
}
