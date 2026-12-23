"use client";

import { Link, Share2 } from "lucide-react";
import { useSyncExternalStore } from "react";
import { toast } from "sonner";

import { SHARE_TARGETS } from "@/features/blog/data/engagement";
import { socialIcons } from "@/shared/components/ui/social-links";

const buttonClasses =
	"u-label border-rule bg-surface-inset text-text-dim hover:border-accent hover:text-accent inline-flex min-h-11 items-center gap-2 rounded-lg border px-4 py-2.5 transition-colors duration-200";

const subscribeNever = () => () => {};
const canNativeShare = () => typeof navigator.share === "function";

export function ShareButtons({
	slug,
	url,
	title,
	labels,
}: {
	slug: string;
	url: string;
	title: string;
	labels: {
		heading: string;
		native: string;
		shareOn: string;
		copyLink: string;
		linkCopied: string;
	};
}) {
	const nativeShare = useSyncExternalStore(
		subscribeNever,
		canNativeShare,
		() => false,
	);

	async function copyLink() {
		try {
			await navigator.clipboard.writeText(url);
			toast.success(labels.linkCopied, {
				id: "blog-link-copy",
				description: url,
				duration: 1800,
			});
		} catch {
			// Clipboard blocked (insecure context or denied): the share links still work.
		}
	}

	async function shareNatively() {
		try {
			await navigator.share({ title, url });
		} catch {
			// Dismissing the share sheet rejects the promise; that is not an error.
		}
	}

	return (
		<section aria-labelledby="share-heading" className="mt-12">
			<h2 id="share-heading" className="u-label text-accent">
				{labels.heading}
			</h2>
			<ul className="mt-5 flex flex-wrap gap-3">
				{nativeShare ? (
					<li>
						<button
							type="button"
							onClick={shareNatively}
							data-analytics-event="post_share"
							data-analytics-source={`${slug}/native`}
							className={buttonClasses}
						>
							<Share2 aria-hidden size={14} strokeWidth={1.75} />
							{labels.native}
						</button>
					</li>
				) : null}
				{SHARE_TARGETS.map((target) => (
					<li key={target.id}>
						<a
							href={target.href({ url, title })}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={`${labels.shareOn} ${target.label}`}
							data-analytics-event="post_share"
							data-analytics-source={`${slug}/${target.id}`}
							className={buttonClasses}
						>
							<svg
								aria-hidden
								viewBox="0 0 24 24"
								fill="currentColor"
								className="size-3.5 shrink-0"
							>
								<path d={socialIcons[target.label]} />
							</svg>
							{target.label}
						</a>
					</li>
				))}
				<li>
					<button
						type="button"
						onClick={copyLink}
						data-analytics-event="post_share"
						data-analytics-source={`${slug}/copy`}
						className={buttonClasses}
					>
						<Link aria-hidden size={14} strokeWidth={1.75} />
						{labels.copyLink}
					</button>
				</li>
			</ul>
		</section>
	);
}
