import { cn } from "@/shared/lib/cn";

export function NoticePanel({
	tone,
	title,
	body,
}: {
	tone: "success" | "error";
	title: string;
	body: string;
}) {
	return (
		<div
			role={tone === "error" ? "alert" : "status"}
			className={cn(
				"bg-surface mt-8 rounded-xl border px-5 py-4",
				tone === "success" ? "border-accent/40" : "border-rule",
			)}
		>
			<p
				className={cn(
					"u-label",
					tone === "success" ? "text-accent" : "text-alert-500",
				)}
			>
				{title}
			</p>
			<p className="text-body text-text-secondary mt-2">{body}</p>
		</div>
	);
}
