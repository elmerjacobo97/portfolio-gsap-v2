import { cn } from "@/shared/lib/cn";

export type ButtonTone = "action" | "outline";

const BASE =
	"inline-flex min-h-11 items-center justify-center rounded-lg px-4 py-3 whitespace-nowrap transition-[scale,transform,background-color,color,border-color] duration-250 ease-(--ease-motion) hover:scale-[1.01] active:scale-[0.99]";

const TONES: Record<ButtonTone, string> = {
	action:
		"bg-accent-fill !text-on-accent hover:bg-accent-fill/90 hover:!text-on-accent focus-visible:!outline-text",
	outline:
		"border border-rule-strong text-text hover:border-accent hover:text-accent",
};

/**
 * Single source for the site's filled and outlined buttons. `ArrowLink` and
 * `Button` both build on it, so links and form buttons cannot drift apart.
 */
export function buttonClasses(tone: ButtonTone = "action", className?: string) {
	return cn(BASE, TONES[tone], className);
}

export function Button({
	tone = "action",
	type = "button",
	className,
	...props
}: React.ComponentProps<"button"> & { tone?: ButtonTone }) {
	return (
		<button
			type={type}
			className={cn(
				buttonClasses(tone),
				"u-meta cursor-pointer disabled:cursor-wait disabled:opacity-70",
				className,
			)}
			{...props}
		/>
	);
}
