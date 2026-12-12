import { BookOpen, Download, Eye, FileText } from "lucide-react";

import type { Resource } from "../data/resources";
import type { Dictionary } from "@/shared/i18n/dictionary";
import type { Locale } from "@/shared/i18n/config";
import { t } from "@/shared/i18n/t";
import { ArrowLink } from "@/shared/components/ui/arrow-link";
import { TransitionLink } from "@/shared/components/motion/transition-link";

const ICON_PROPS = {
	"aria-hidden": true,
	size: 16,
	strokeWidth: 1.5,
	strokeLinecap: "square",
	strokeLinejoin: "miter",
} as const;

// Shared by every action: icon always visible, label visible from `md` up.
// `sr-only` keeps the accessible name below `md`, where only the icon fits.
const actionClasses =
	"u-meta inline-flex min-h-11 items-center justify-center gap-2 px-3 py-3 whitespace-nowrap transition-[background-color,color,border-color] duration-200 md:px-4";
const labelClasses = "sr-only md:not-sr-only";

export function ResourceCard({
	resource,
	locale,
	index,
	dict,
	onPreview,
}: {
	resource: Resource;
	locale: Locale;
	index: number;
	dict: Dictionary["resources"];
	onPreview: (resource: Resource) => void;
}) {
	const guideHref = `/${locale}/resources/${resource.slug}`;
	const searchText = [
		t(resource.title, locale),
		t(resource.description, locale),
		resource.category,
		resource.slug,
		...resource.tags,
	]
		.filter(Boolean)
		.join(" ");

	return (
		<article
			className="resource-item border-rule grid grid-cols-12 gap-x-[var(--spacing-gutter)] gap-y-6 border-b py-8 md:py-10"
			data-resource-search={searchText}
		>
			<div className="col-span-12 md:col-span-3">
				<p className="u-meta text-accent">
					<span data-resource-number>
						{String(index + 1).padStart(2, "0")}
					</span>
				</p>
				<p className="u-label text-text-dim mt-2 flex items-center gap-2">
					<FileText {...ICON_PROPS} size={14} />
					{dict.formatLabel} · {resource.sizeKb} KB · {resource.pages}{" "}
					{dict.pagesUnit}
				</p>
				{dict.languageBadge ? (
					<p className="u-label border-rule-strong text-text-dim mt-3 inline-block border px-2 py-1">
						{dict.languageBadge}
					</p>
				) : null}
			</div>

			<div className="col-span-12 md:col-span-9">
				<p className="u-label text-accent">{resource.category}</p>
				<h3 className="text-h2 u-wide mt-3">
					<TransitionLink
						href={guideHref}
						className="hover:text-accent transition-colors duration-200"
					>
						{t(resource.title, locale)}
					</TransitionLink>
				</h3>
				<p className="text-body text-text-secondary mt-4 max-w-[58ch]">
					{t(resource.description, locale)}
				</p>
				<ul className="u-label text-text-dim mt-5 flex flex-wrap gap-x-4 gap-y-1">
					{resource.tags.map((tag) => (
						<li key={tag}>#{tag}</li>
					))}
				</ul>

				<div className="mt-8 flex flex-wrap gap-3">
					<TransitionLink
						href={guideHref}
						className={`${actionClasses} bg-accent-fill !text-on-accent hover:bg-accent-fill/90`}
					>
						<BookOpen {...ICON_PROPS} />
						<span>{dict.readGuideLabel}</span>
					</TransitionLink>
					{/* iOS Safari cannot scroll an embedded PDF, so the preview is desktop-only. */}
					<button
						type="button"
						onClick={() => onPreview(resource)}
						className={`${actionClasses} border-rule-strong text-text hover:border-accent hover:text-accent hidden border md:inline-flex`}
					>
						<Eye {...ICON_PROPS} />
						<span className={labelClasses}>{dict.previewLabel}</span>
					</button>
					<ArrowLink
						href={resource.file}
						external
						analyticsEvent="resource_view"
						analyticsSource={resource.slug}
						className={`${actionClasses} border-rule-strong text-text hover:border-accent hover:text-accent border`}
					>
						<span className={labelClasses}>{dict.openLabel}</span>
					</ArrowLink>
					<a
						href={resource.file}
						download
						data-analytics-event="resource_download"
						data-analytics-source={resource.slug}
						className={`${actionClasses} border-rule-strong text-text hover:border-accent hover:text-accent border`}
					>
						<Download {...ICON_PROPS} />
						<span className={labelClasses}>{dict.downloadLabel}</span>
					</a>
				</div>
			</div>
		</article>
	);
}
