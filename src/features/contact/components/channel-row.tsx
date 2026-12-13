"use client";

import { ArrowUpRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import type { AnalyticsEvent } from "@/shared/lib/analytics";

/**
 * Label above value, not beside it — a long value (the email) would otherwise
 * push the arrow past the column edge at the widest breakpoints.
 *
 * `onActivateAction` turns the row into a button-like control that still
 * carries a real href, so it works without JS and on middle-click.
 */
export function ChannelRow({
	label,
	value,
	href,
	icon: Icon,
	external,
	onActivateAction,
	analyticsEvent,
	analyticsSource,
}: {
	label: string;
	value: string;
	href: string;
	icon?: LucideIcon;
	external?: boolean;
	onActivateAction?: () => void;
	analyticsEvent?: AnalyticsEvent;
	analyticsSource?: string;
}) {
	const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
		if (!onActivateAction) return;
		if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
			return;
		e.preventDefault();
		onActivateAction();
	};

	return (
		<a
			href={href}
			onClick={handleClick}
			{...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
			data-analytics-event={analyticsEvent}
			data-analytics-source={analyticsSource}
			className="channel-row border-rule bg-surface/60 hover:border-accent group relative block overflow-hidden rounded-xl border px-5 py-5 transition-colors duration-250"
		>
			<span
				aria-hidden
				className="bg-accent-fill absolute inset-0 origin-left scale-x-0 transition-transform duration-300 ease-(--ease-motion) group-hover:scale-x-100 group-focus-visible:scale-x-100"
			/>
			<span className="relative block">
				<span className="u-label flex items-center gap-2 transition-colors duration-250 group-hover:!text-on-accent/60 group-focus-visible:!text-on-accent/60">
					{Icon ? (
						<Icon
							aria-hidden
							size={14}
							strokeWidth={1.75}
							className="shrink-0"
						/>
					) : null}
					{label}
				</span>
				<span className="text-h3 u-wide group-hover:text-on-accent group-focus-visible:text-on-accent mt-2 flex min-w-0 items-baseline gap-3 transition-colors duration-250">
					<span className="min-w-0 flex-1 truncate">{value}</span>
					<ArrowUpRight
						aria-hidden
						size={16}
						strokeWidth={1.75}
						className="shrink-0 transition-transform duration-250 ease-(--ease-motion) group-hover:translate-x-1 group-hover:-translate-y-1 group-focus-visible:translate-x-1 group-focus-visible:-translate-y-1"
					/>
				</span>
			</span>
		</a>
	);
}
