import { cn } from "@/shared/lib/cn";

/**
 * Pure-CSS infinite horizontal loop. Runs entirely on the browser compositor
 * with zero per-frame JS work, and collapses to a static wrapped strip under
 * `prefers-reduced-motion: reduce`.
 */
export function Marquee({
	children,
	duration = 26,
	className,
	trackClassName,
}: {
	children: React.ReactNode;
	duration?: number;
	className?: string;
	trackClassName?: string;
}) {
	return (
		<div className={cn("marquee-fade overflow-hidden", className)}>
			<div
				className={cn("marquee-track flex w-max", trackClassName)}
				style={{
					animationDuration: `${duration}s`,
				}}
			>
				<div className="marquee-copy-primary flex shrink-0 items-center">
					{children}
				</div>
				<div
					aria-hidden
					className="marquee-copy-clone flex shrink-0 items-center"
				>
					{children}
				</div>
			</div>
		</div>
	);
}
