"use client";

import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useState,
} from "react";

import { trackEvent } from "@/shared/lib/analytics";
import {
	STORAGE_KEYS,
	isReaction,
	type Reaction,
} from "@/features/blog/data/engagement";

type ReactionCounts = Record<Reaction, number>;

interface PostStatsValue {
	views: number | null;
	reactions: ReactionCounts | null;
	reacted: readonly Reaction[];
	toggleReaction: (reaction: Reaction) => void;
}

const PostStatsContext = createContext<PostStatsValue | null>(null);

/** Dedupes the view request so React strict-mode double mounts count once. */
const pendingViews = new Map<string, Promise<number | null>>();

function statsUrl(slug: string) {
	return `/api/blog/${slug}/stats`;
}

async function request<T>(slug: string, init?: RequestInit): Promise<T | null> {
	try {
		const response = await fetch(statsUrl(slug), init);
		return response.ok ? ((await response.json()) as T) : null;
	} catch {
		return null;
	}
}

function post<T>(slug: string, body: object) {
	return request<T>(slug, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(body),
	});
}

function countViewOnce(slug: string): Promise<number | null> {
	const pending = pendingViews.get(slug);
	if (pending) return pending;

	const storageKey = `${STORAGE_KEYS.viewedPrefix}${slug}`;
	try {
		if (sessionStorage.getItem(storageKey)) return Promise.resolve(null);
		sessionStorage.setItem(storageKey, "1");
	} catch {
		// Storage blocked: skip counting rather than inflating views on every load.
		return Promise.resolve(null);
	}

	const counting = post<{ views: number }>(slug, { type: "view" }).then(
		(result) => result?.views ?? null,
	);
	pendingViews.set(slug, counting);
	return counting;
}

function readReacted(slug: string): Reaction[] {
	try {
		const stored = JSON.parse(
			localStorage.getItem(`${STORAGE_KEYS.reactedPrefix}${slug}`) ?? "[]",
		);
		return Array.isArray(stored) ? stored.filter(isReaction) : [];
	} catch {
		return [];
	}
}

function saveReacted(slug: string, reacted: readonly Reaction[]) {
	try {
		localStorage.setItem(
			`${STORAGE_KEYS.reactedPrefix}${slug}`,
			JSON.stringify(reacted),
		);
	} catch {
		// Persistence is a convenience; the reaction itself already counted.
	}
}

export function PostStatsProvider({
	slug,
	children,
}: {
	slug: string;
	children: React.ReactNode;
}) {
	const [views, setViews] = useState<number | null>(null);
	const [reactions, setReactions] = useState<ReactionCounts | null>(null);
	const [reacted, setReacted] = useState<readonly Reaction[]>([]);

	useEffect(() => {
		let cancelled = false;

		Promise.all([
			request<{ views: number; reactions: ReactionCounts }>(slug),
			countViewOnce(slug),
		]).then(([stats, countedViews]) => {
			if (cancelled) return;
			if (stats) {
				// Read on the client after the request: localStorage does not exist
				// during SSR and the reactions only render once `stats` arrives.
				setReacted(readReacted(slug));
				setReactions(stats.reactions);
				setViews(Math.max(stats.views, countedViews ?? 0));
			}
		});

		return () => {
			cancelled = true;
		};
	}, [slug]);

	const toggleReaction = useCallback(
		(reaction: Reaction) => {
			const wasActive = reacted.includes(reaction);
			const delta = wasActive ? -1 : 1;
			const next = wasActive
				? reacted.filter((item) => item !== reaction)
				: [...reacted, reaction];

			const shift = (amount: number) =>
				setReactions((current) =>
					current
						? { ...current, [reaction]: Math.max(0, current[reaction] + amount) }
						: current,
				);

			setReacted(next);
			saveReacted(slug, next);
			shift(delta);
			if (!wasActive) trackEvent("post_reaction", { source: slug, reaction });

			post<{ count: number }>(slug, { type: "reaction", reaction, delta }).then(
				(result) => {
					if (result) {
						setReactions((current) =>
							current ? { ...current, [reaction]: result.count } : current,
						);
						return;
					}
					setReacted(reacted);
					saveReacted(slug, reacted);
					shift(-delta);
				},
			);
		},
		[reacted, slug],
	);

	const value = useMemo(
		() => ({ views, reactions, reacted, toggleReaction }),
		[views, reactions, reacted, toggleReaction],
	);

	return (
		<PostStatsContext.Provider value={value}>
			{children}
		</PostStatsContext.Provider>
	);
}

export function usePostStats() {
	const value = useContext(PostStatsContext);
	if (!value) {
		throw new Error("usePostStats must be used inside <PostStatsProvider>");
	}
	return value;
}
