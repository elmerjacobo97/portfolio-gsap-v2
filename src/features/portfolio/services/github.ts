import "server-only";

export type ContributionDay = {
	date: string;
	count: number;
	level: 0 | 1 | 2 | 3 | 4;
};

export type MonthlyContribution = {
	key: string;
	year: number;
	month: number;
	count: number;
	activeDays: number;
	maxDay: number;
};

export type GithubStats = {
	total: number;
	activeDays: number;
	bestStreak: number;
	currentStreak: number;
	peakMonth: MonthlyContribution;
};

export type LanguageShare = {
	name: string;
	count: number;
	percentage: number;
	isOther?: boolean;
};

export type GithubActivityData = {
	days: ContributionDay[];
	firstWeekday: number;
	weeks: number;
	monthly: MonthlyContribution[];
	stats: GithubStats;
	languages: {
		totalRepos: number;
		items: LanguageShare[];
	} | null;
};

const GITHUB_USERNAME = "elmerjacobo97";
const REVALIDATE_SECONDS = 86400;
const FETCH_TIMEOUT_MS = 4000;
const TOP_LANGUAGES_LIMIT = 5;

type ContributionsApiResponse = {
	total?: { lastYear?: number };
	contributions?: ContributionDay[];
};

type GithubRepo = {
	fork?: boolean;
	archived?: boolean;
	language?: string | null;
};

function computeStats(
	days: ContributionDay[],
	reportedTotal: number,
): { monthly: MonthlyContribution[]; stats: GithubStats } {
	const monthTotals = new Map<string, MonthlyContribution>();
	let activeDays = 0;
	let bestStreak = 0;
	let runningStreak = 0;
	let sumDays = 0;

	for (const day of days) {
		sumDays += day.count;
		if (day.count > 0) {
			activeDays += 1;
			runningStreak += 1;
			if (runningStreak > bestStreak) bestStreak = runningStreak;
		} else {
			runningStreak = 0;
		}

		const [yearStr, monthStr] = day.date.split("-");
		const year = Number(yearStr);
		const month = Number(monthStr);
		const key = `${yearStr}-${monthStr}`;
		const existing = monthTotals.get(key);
		if (existing) {
			existing.count += day.count;
			if (day.count > 0) existing.activeDays += 1;
			if (day.count > existing.maxDay) existing.maxDay = day.count;
		} else {
			monthTotals.set(key, {
				key,
				year,
				month,
				count: day.count,
				activeDays: day.count > 0 ? 1 : 0,
				maxDay: day.count,
			});
		}
	}

	// Current streak: tolerate today still having 0 contributions by checking from yesterday.
	let currentStreak = 0;
	for (let i = days.length - 1; i >= 0; i -= 1) {
		if (days[i].count > 0) {
			currentStreak += 1;
		} else if (i === days.length - 1) {
			continue;
		} else {
			break;
		}
	}

	const sortedMonths = Array.from(monthTotals.values()).sort((a, b) =>
		a.key.localeCompare(b.key),
	);
	const monthly = sortedMonths.slice(-12);

	let peakMonth = monthly[0] ?? {
		key: "",
		year: new Date().getUTCFullYear(),
		month: new Date().getUTCMonth() + 1,
		count: 0,
		activeDays: 0,
		maxDay: 0,
	};
	for (const entry of monthly) {
		if (entry.count >= peakMonth.count) {
			peakMonth = entry;
		}
	}

	return {
		monthly,
		stats: {
			total: reportedTotal > 0 ? reportedTotal : sumDays,
			activeDays,
			bestStreak,
			currentStreak,
			peakMonth,
		},
	};
}

async function fetchContributions(): Promise<{
	total: number;
	days: ContributionDay[];
} | null> {
	try {
		const res = await fetch(
			`https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`,
			{
				next: { revalidate: REVALIDATE_SECONDS },
				signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
			},
		);
		if (!res.ok) return null;

		const data = (await res.json()) as ContributionsApiResponse;
		if (!Array.isArray(data.contributions) || data.contributions.length === 0) {
			return null;
		}

		return {
			total: data.total?.lastYear ?? 0,
			days: data.contributions,
		};
	} catch {
		return null;
	}
}

async function fetchPublicLanguages(): Promise<GithubActivityData["languages"]> {
	try {
		const headers: Record<string, string> = {
			Accept: "application/vnd.github+json",
			"User-Agent": "elmerjacobo.dev",
		};
		if (process.env.GITHUB_TOKEN) {
			headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
		}

		const res = await fetch(
			`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&type=owner&sort=pushed`,
			{
				headers,
				next: { revalidate: REVALIDATE_SECONDS },
				signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
			},
		);
		if (!res.ok) return null;

		const repos = (await res.json()) as unknown;
		if (!Array.isArray(repos)) return null;

		const counts = new Map<string, number>();
		let totalRepos = 0;

		for (const repo of repos as GithubRepo[]) {
			if (repo.fork || repo.archived || !repo.language) continue;
			totalRepos += 1;
			counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
		}

		if (totalRepos === 0) return null;

		const sorted = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
		const top = sorted.slice(0, TOP_LANGUAGES_LIMIT);
		const restCount = sorted
			.slice(TOP_LANGUAGES_LIMIT)
			.reduce((sum, [, count]) => sum + count, 0);

		const items: LanguageShare[] = top.map(([name, count]) => ({
			name,
			count,
			percentage: Math.round((count / totalRepos) * 100),
		}));

		if (restCount > 0) {
			items.push({
				name: "Other",
				count: restCount,
				percentage: Math.max(
					1,
					100 - items.reduce((sum, item) => sum + item.percentage, 0),
				),
				isOther: true,
			});
		}

		return { totalRepos, items };
	} catch {
		return null;
	}
}

export async function getGithubActivity(): Promise<GithubActivityData | null> {
	const [contribResult, languagesResult] = await Promise.allSettled([
		fetchContributions(),
		fetchPublicLanguages(),
	]);

	const contributions =
		contribResult.status === "fulfilled" ? contribResult.value : null;
	if (!contributions) return null;

	const firstWeekday = new Date(
		`${contributions.days[0].date}T00:00:00Z`,
	).getUTCDay();
	const weeks = Math.ceil(
		(firstWeekday + contributions.days.length) / 7,
	);
	const { monthly, stats } = computeStats(
		contributions.days,
		contributions.total,
	);
	const languages =
		languagesResult.status === "fulfilled" ? languagesResult.value : null;

	return {
		days: contributions.days,
		firstWeekday,
		weeks,
		monthly,
		stats,
		languages,
	};
}
