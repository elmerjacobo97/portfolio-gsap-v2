"use client";

import type { Project } from "../data/projects";
import type { Locale } from "@/shared/i18n/config";
import { t } from "@/shared/i18n/t";
import { cn } from "@/shared/lib/cn";
import { ArrowLink } from "@/shared/components/ui/arrow-link";
import { MediaPlate } from "./media-plate";

/** Editorial project link. Motion belongs to the section entrance, not hover. */
const PLACEMENT = [
	"lg:col-span-10 lg:col-start-2",
	"lg:col-span-6 lg:col-start-1",
	"lg:col-span-6 lg:col-start-7",
	"lg:col-span-6 lg:col-start-1",
	"lg:col-span-6 lg:col-start-7",
] as const;

export function ProjectCard({
	project,
	locale,
	index,
	viewDetailsLabel,
	openLiveLabel,
	openRepoLabel,
	onOpenDetails,
}: {
	project: Project;
	locale: Locale;
	index: number;
	viewDetailsLabel: string;
	openLiveLabel: string;
	openRepoLabel: string;
	onOpenDetails: (project: Project) => void;
}) {
	const title = t(project.title, locale);

	return (
		<article
			className={cn(
				"project-card group col-span-12",
				PLACEMENT[index % PLACEMENT.length],
			)}
		>
			<div className="flex items-baseline justify-between gap-6 border-rule border-y py-3">
				<div className="u-meta text-text-dim flex min-w-0 flex-wrap gap-x-3 gap-y-1">
					<span className="text-accent">
						{String(index + 1).padStart(2, "0")}
					</span>
					<span>{t(project.client, locale)}</span>
					<span aria-hidden className="text-outline">
						/
					</span>
					<span>{project.year}</span>
				</div>
				<span className="u-label text-text-dim hidden shrink-0 sm:block">
					{t(project.role, locale)}
				</span>
			</div>

			<MediaPlate
				project={project}
				locale={locale}
				wide={index === 0}
				className="project-card-media mt-5 border-rule-strong transition-[border-color] duration-300 group-hover:border-accent"
			/>

			<div className="mt-5">
				<h3 className="text-h2 u-wide transition-colors duration-300 group-hover:text-accent">
					{title}
				</h3>
				<p className="text-lead text-text mt-3 max-w-[46ch]">
					{t(project.tagline, locale)}
				</p>
				<p className="text-body text-text-secondary mt-3 max-w-[58ch]">
					{t(project.summary, locale)}
				</p>

				{project.metrics.length > 0 ? (
					<dl className="border-rule mt-5 flex flex-wrap gap-x-8 gap-y-3 border-t pt-4">
						{project.metrics.map((metric) => (
							<div
								key={t(metric.label, locale)}
								className="flex flex-col gap-1"
							>
								<dt className="u-label text-text-dim">
									{t(metric.label, locale)}
								</dt>
								<dd className="u-meta text-accent">
									{metric.value}
								</dd>
							</div>
						))}
					</dl>
				) : null}

				<div className="mt-6 flex flex-wrap items-center gap-3">
					{project.body.length > 0 ? (
						<button
							type="button"
							onClick={() => onOpenDetails(project)}
							data-analytics-event="project_view"
							data-analytics-source={`${project.slug}-details`}
							className="u-meta border-rule-strong text-text hover:border-accent hover:text-accent inline-flex min-h-11 items-center justify-center border px-4 py-3 whitespace-nowrap transition-[background-color,color,border-color] duration-200"
						>
							{viewDetailsLabel}
						</button>
					) : null}
					{project.liveUrl ? (
						<ArrowLink
							href={project.liveUrl}
							external
							analyticsEvent="project_view"
							analyticsSource={`${project.slug}-live`}
							tone="action"
							className="u-meta"
						>
							{openLiveLabel}
						</ArrowLink>
					) : null}
					{project.repoUrl ? (
						<ArrowLink
							href={project.repoUrl}
							external
							analyticsEvent="project_view"
							analyticsSource={`${project.slug}-repo`}
							tone={project.liveUrl ? "outline" : "action"}
							className="u-meta"
						>
							{openRepoLabel}
						</ArrowLink>
					) : null}
				</div>
			</div>

			<div className="mt-5 border-rule border-t pt-3">
				<p className="u-label text-text-dim leading-relaxed">
					{project.stack.join(" · ")}
				</p>
			</div>
		</article>
	);
}
