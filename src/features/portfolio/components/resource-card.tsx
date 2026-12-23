import { ViewTransition } from "react";
import { BookOpen, Download, FileText } from "lucide-react";

import { resourceCategory, type Resource } from "../data/resources";
import type { Dictionary } from "@/shared/i18n/dictionary";
import type { Locale } from "@/shared/i18n/config";
import { t } from "@/shared/i18n/t";
import { cn } from "@/shared/lib/cn";
import { TransitionLink } from "@/shared/components/motion/transition-link";
import { buttonClasses } from "@/shared/components/ui/button";

const ICON_PROPS = {
	"aria-hidden": true,
	size: 16,
	className: "shrink-0",
	strokeWidth: 1.75,
} as const;

export function ResourceCard({
	resource,
	locale,
	index,
	dict,
	layout = "list",
}: {
	resource: Resource;
	locale: Locale;
	index: number;
	dict: Dictionary["resources"];
	layout?: "list" | "grid";
}) {
	const isGrid = layout === "grid";
	// The grid sits right under the resources page `h1`; the home list sits under a section `h2`.
	const Heading = isGrid ? "h2" : "h3";

	const category = resourceCategory(resource, locale);
	const guideHref = `/${locale}/resources/${resource.slug}`;
	const downloadHref = `/downloads/${resource.file.split("/").pop()}`;
	const searchText = [
		t(resource.title, locale),
		t(resource.description, locale),
		category,
		resource.kind,
		resource.slug,
		...resource.tags,
	]
		.filter(Boolean)
		.join(" ");

	return (
		<article
			className={cn(
				"resource-item surface-sheen surface-sheen-hover border-rule bg-surface-inset hover:border-rule-strong relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-2xl border p-6 transition-colors duration-250 [&[hidden]]:hidden",
				!isGrid && "sm:p-8",
			)}
			data-resource-search={searchText}
			data-resource-kind={resource.kind}
		>
			<div className="min-w-0">
				<div className="u-label flex flex-wrap items-center gap-x-3 gap-y-2">
					<span data-resource-number className="u-meta text-accent tabular-nums">
						{String(index + 1).padStart(2, "0")}
					</span>
					<span aria-hidden className="text-outline">
						/
					</span>
					<span className="text-accent">{category}</span>
					{dict.languageBadge ? (
						<span className="border-rule-strong bg-surface text-text-dim rounded-md border px-2 py-0.5">
							{dict.languageBadge}
						</span>
					) : null}
				</div>

				<Heading className="text-h2 u-wide mt-4">
					<ViewTransition
						name={`resource-title-${resource.slug}`}
						share="morph"
						default="none"
					>
						<TransitionLink
							href={guideHref}
							className="decoration-accent inline-block w-fit underline-offset-4 transition-colors duration-200 hover:text-accent hover:underline focus-visible:underline"
						>
							{t(resource.title, locale)}
						</TransitionLink>
					</ViewTransition>
				</Heading>
				<p className="text-body text-text-secondary mt-3 max-w-[58ch]">
					{t(resource.description, locale)}
				</p>
				<ul className="mt-5 flex flex-wrap gap-2">
					{resource.tags.map((tag) => (
						<li
							key={tag}
							className="border-rule bg-surface u-label text-text-secondary rounded-md border px-2.5 py-1.5"
						>
							{tag}
						</li>
					))}
				</ul>
			</div>

			<div className="border-rule flex flex-col gap-4 border-t pt-5">
				<p className="u-label text-text-dim flex items-center gap-2">
					<FileText {...ICON_PROPS} size={14} />
					{dict.formatLabel} · {resource.sizeKb} KB · {resource.pages}{" "}
					{dict.pagesUnit}
				</p>

				<div className="flex flex-wrap items-center gap-3">
					<TransitionLink
						href={guideHref}
						className={buttonClasses("action", "u-meta gap-2")}
					>
						<BookOpen {...ICON_PROPS} />
						<span>{dict.readGuideLabel}</span>
					</TransitionLink>
					<a
						href={downloadHref}
						download
						data-analytics-event="resource_download"
						data-analytics-source={resource.slug}
						className={buttonClasses("outline", "u-meta gap-2")}
					>
						<Download {...ICON_PROPS} />
						<span>
							{dict.downloadLabel} {dict.formatLabel}
						</span>
					</a>
				</div>
			</div>
		</article>
	);
}
