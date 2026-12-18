import { ViewTransition } from "react";
import { BookOpen, Download, Eye, FileText } from "lucide-react";

import { resourceCategory, type Resource } from "../data/resources";
import type { Dictionary } from "@/shared/i18n/dictionary";
import type { Locale } from "@/shared/i18n/config";
import { t } from "@/shared/i18n/t";
import { ArrowLink } from "@/shared/components/ui/arrow-link";
import { TransitionLink } from "@/shared/components/motion/transition-link";

const ICON_PROPS = {
	"aria-hidden": true,
	size: 16,
	className: "shrink-0",
	strokeWidth: 1.75,
} as const;

const baseActionClasses =
	"u-meta inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 py-3 whitespace-nowrap transition-[scale,transform,background-color,color,border-color] duration-250 ease-(--ease-motion) hover:scale-[1.01] active:scale-[0.99]";

export function ResourceCard({
	resource,
	locale,
	index,
	dict,
	onPreview,
	layout = "list",
}: {
	resource: Resource;
	locale: Locale;
	index: number;
	dict: Dictionary["resources"];
	onPreview: (resource: Resource) => void;
	layout?: "list" | "grid";
}) {
	const isGrid = layout === "grid";
	const actionClasses = isGrid
		? baseActionClasses
		: `${baseActionClasses} md:w-full md:justify-start md:px-4`;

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
			className={
				isGrid
					? "resource-item surface-sheen surface-sheen-hover border-rule bg-surface-inset hover:border-rule-strong relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-2xl border p-6 transition-colors duration-250 [&[hidden]]:hidden"
					: "resource-item surface-sheen surface-sheen-hover border-rule bg-surface-inset hover:border-rule-strong relative grid gap-6 overflow-hidden rounded-2xl border p-6 transition-colors duration-250 sm:p-8 md:grid-cols-[minmax(0,1fr)_15rem] md:gap-0 lg:grid-cols-[minmax(0,1fr)_17rem] [&[hidden]]:hidden"
			}
			data-resource-search={searchText}
			data-resource-kind={resource.kind}
		>
			<div className={isGrid ? "min-w-0" : "min-w-0 md:pr-8 lg:pr-10"}>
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

				<h3 className="text-h2 u-wide mt-4">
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
				</h3>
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

			<div
				className={
					isGrid
						? "border-rule flex flex-col gap-4 border-t pt-5"
						: "border-rule flex flex-col gap-4 border-t pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-8 lg:pl-10"
				}
			>
				<p className="u-label text-text-dim flex items-center gap-2">
					<FileText {...ICON_PROPS} size={14} />
					{dict.formatLabel} · {resource.sizeKb} KB · {resource.pages}{" "}
					{dict.pagesUnit}
				</p>

				<div
					className={
						isGrid
							? "grid grid-cols-2 gap-2"
							: "grid grid-cols-2 gap-2 md:flex md:flex-col md:gap-2.5"
					}
				>
					<TransitionLink
						href={guideHref}
						className={`${actionClasses} bg-accent-fill !text-on-accent hover:bg-accent-fill/90 ${isGrid ? "col-span-2" : "col-span-2 md:col-auto"}`}
					>
						<BookOpen {...ICON_PROPS} />
						<span>{dict.readGuideLabel}</span>
					</TransitionLink>
					{/* iOS Safari cannot scroll an embedded PDF, so the preview is desktop-only. */}
					<button
						type="button"
						onClick={() => onPreview(resource)}
						className={`${actionClasses} border-rule-strong text-text hover:border-accent hover:text-accent cursor-pointer border max-md:hidden ${isGrid ? "col-span-2" : ""}`}
					>
						<Eye {...ICON_PROPS} />
						<span>{dict.previewLabel}</span>
					</button>
					<ArrowLink
						href={resource.file}
						external
						analyticsEvent="resource_view"
						analyticsSource={resource.slug}
						className={`${actionClasses} border-rule-strong text-text hover:border-accent hover:text-accent border`}
					>
						<span>
							{dict.openLabel}
							{!isGrid ? (
								<span className="max-md:hidden"> {dict.formatLabel}</span>
							) : null}
						</span>
					</ArrowLink>
					<a
						href={downloadHref}
						download
						data-analytics-event="resource_download"
						data-analytics-source={resource.slug}
						className={`${actionClasses} border-rule-strong text-text hover:border-accent hover:text-accent border`}
					>
						<Download {...ICON_PROPS} />
						<span>
							{dict.downloadLabel}
							{!isGrid ? (
								<span className="max-md:hidden"> {dict.formatLabel}</span>
							) : null}
						</span>
					</a>
				</div>
			</div>
		</article>
	);
}