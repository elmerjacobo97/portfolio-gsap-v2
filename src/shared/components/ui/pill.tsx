import { cn } from "@/shared/lib/cn";

/** Availability badge with restrained pulse respecting reduced motion. */
export function Pill({
	children,
	className,
}: {
	children: React.ReactNode;
	className?: string;
}) {
	return (
		<span
			className={cn(
				"border-rule bg-surface-inset u-label text-text inline-flex items-center gap-2.5 rounded-lg border px-3 py-1.5",
				className,
			)}
		>
			<span className="relative flex size-1.5">
				<span className="bg-accent-fill absolute inset-0 rounded-full motion-safe:animate-[ping_1.6s_ease-out_3]" />
				<span className="bg-accent-fill relative size-1.5 rounded-full" />
			</span>
			{children}
		</span>
	);
}
