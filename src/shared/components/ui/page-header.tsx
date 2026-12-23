import { ViewTransition } from "react";
import { ArrowLeft } from "lucide-react";

import { TransitionLink } from "@/shared/components/motion/transition-link";
import { cn } from "@/shared/lib/cn";

/**
 * Opening of every internal page: link one level up, optional metadata, `h1`,
 * and lead. Home sections use `SectionHeader` instead.
 */
export function PageHeader({
	backHref,
	backLabel,
	meta,
	title,
	titleTransitionName,
	lead,
	className,
	children,
}: {
	backHref: string;
	backLabel: string;
	meta?: React.ReactNode;
	title: string;
	/** Morphs the title from the card that shares this view-transition name. */
	titleTransitionName?: string;
	lead: string;
	className?: string;
	children?: React.ReactNode;
}) {
	const heading = (
		<h1 className={cn("text-h1 u-wide w-fit", meta ? "mt-6" : undefined)}>{title}</h1>
	);

	return (
		<>
			<TransitionLink
				href={backHref}
				preferBack
				className="group u-label text-text-dim hover:text-accent hover:bg-surface-inset -ml-3 inline-flex min-h-11 items-center gap-2 rounded-lg px-3 py-2.5 transition-colors duration-200"
			>
				<ArrowLeft
					aria-hidden
					size={14}
					strokeWidth={1.75}
					className="transition-transform duration-200 group-hover:-translate-x-0.5"
				/>
				{backLabel}
			</TransitionLink>

			<header className={cn("mt-10", className)}>
				{meta}
				{titleTransitionName ? (
					<ViewTransition
						name={titleTransitionName}
						share="morph"
						default="none"
					>
						{heading}
					</ViewTransition>
				) : (
					heading
				)}
				<p className="text-lead text-text-secondary mt-6 max-w-[58ch]">
					{lead}
				</p>
				{children}
			</header>
		</>
	);
}
