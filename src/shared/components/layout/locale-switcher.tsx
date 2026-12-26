"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { locales, type Locale } from "@/shared/i18n/config";

/**
 * Slugs are deliberately not translated, so switching locale is a pure swap of
 * path segment 0 — it works identically on `/es` and on any future nested route.
 */
export function LocaleSwitcher({
	locale,
	label,
}: {
	locale: Locale;
	label: string;
}) {
	const pathname = usePathname();
	const other = locales.find((l) => l !== locale) ?? locale;

	const segments = pathname.split("/");
	segments[1] = other;
	const href = segments.join("/") || `/${other}`;

	return (
		<Link
			href={href}
			scroll={false}
			className="u-meta text-text-dim hover:text-accent hover:bg-surface-inset inline-flex items-center rounded-lg px-2.5 py-2 transition-colors duration-200"
		>
			{/*
			 * No aria-label here. An aria-label that does not contain the visible
			 * text ("ES / EN") makes the accessible name diverge from what a voice
			 * -control user would say (axe: label-content-name-mismatch). The
			 * sr-only suffix appends the intent instead of replacing the label.
			 */}
			<span
				className={
					locale === "es"
						? "text-text decoration-accent underline decoration-2 underline-offset-4"
						: "text-text-dim/70"
				}
			>
				ES
			</span>
			<span aria-hidden className="text-outline mx-1">
				/
			</span>
			<span
				className={
					locale === "en"
						? "text-text decoration-accent underline decoration-2 underline-offset-4"
						: "text-text-dim/70"
				}
			>
				EN
			</span>
			<span className="sr-only"> — {label}</span>
		</Link>
	);
}
