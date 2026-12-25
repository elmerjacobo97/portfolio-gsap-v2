"use client";

import { formatMetricValue, type Project } from "../data/projects";
import type { Locale } from "@/shared/i18n/config";
import { t } from "@/shared/i18n/t";
import { cn } from "@/shared/lib/cn";
import { MediaReveal, Reveal } from "@/shared/components/motion/reveal";
import { ArrowLink } from "@/shared/components/ui/arrow-link";
import { MediaPlate } from "./media-plate";

const PLACEMENT = [
	"lg:col-span-10 lg:col-start-2",
	"lg:col-span-5 lg:col-start-2",
	"lg:col-span-5 lg:col-start-7",
	"lg:col-span-5 lg:col-start-2",
	"lg:col-span-5 lg:col-start-7",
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
				"project-card group col-span-12 flex h-full flex-col",
				PLACEMENT[index % PLACEMENT.length],
			)}
		>
			<div className="flex items-baseline justify-between gap-6">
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

			<MediaReveal className="mt-5">
				<MediaPlate
					project={project}
					locale={locale}
					wide={index === 0}
					className="border-rule"
				/>
			</MediaReveal>

			<Reveal className="mt-6 flex flex-1 flex-col">
				<div>
					<h3 className="text-h2 u-wide">
						{project.body.length > 0 ? (
							<button
								type="button"
								onClick={() => onOpenDetails(project)}
								data-analytics-event="project_view"
								data-analytics-source={`${project.slug}-title`}
								className="decoration-accent cursor-pointer text-left underline-offset-4 transition-colors duration-250 group-hover:text-accent hover:underline focus-visible:underline"
							>
								{title}
							</button>
						) : project.liveUrl ? (
							<a
								href={project.liveUrl}
								target="_blank"
								rel="noopener noreferrer"
								className="decoration-accent underline-offset-4 transition-colors duration-250 group-hover:text-accent hover:underline focus-visible:underline"
							>
								{title}
							</a>
						) : (
							<span className="transition-colors duration-250 group-hover:text-accent">
								{title}
							</span>
						)}
					</h3>
					<p className="text-lead text-text mt-3 max-w-[46ch]">
						{t(project.tagline, locale)}
					</p>
					<p className="text-body text-text-secondary mt-3 max-w-[58ch]">
						{t(project.summary, locale)}
					</p>
				</div>

				<div className="mt-6 flex flex-1 flex-col">
					{project.metrics.length > 0 ? (
						<dl className="bg-surface-inset border-rule divide-rule grid grid-cols-1 divide-y overflow-hidden rounded-xl border sm:grid-flow-col sm:auto-cols-fr sm:divide-x sm:divide-y-0">
							{project.metrics.map((metric) => (
								<div
									key={t(metric.label, locale)}
									className="flex min-w-0 flex-col justify-between gap-1 px-4 py-3.5"
								>
									<dt className="u-label text-text-dim whitespace-nowrap">
										{t(metric.label, locale)}
									</dt>
									<dd
										className={cn(
											"u-wide text-accent whitespace-nowrap",
											index > 0
												? "text-[clamp(0.8125rem,1vw,1rem)] leading-[1.28] tracking-[-0.015em]"
												: "text-h3",
										)}
									>
										{formatMetricValue(metric.value, locale)}
									</dd>
								</div>
							))}
						</dl>
					) : null}

					{project.stack.length > 0 ? (
						<ul className="mt-5 flex flex-wrap gap-2">
							{(index > 0 ? project.stack.slice(0, 5) : project.stack).map(
								(tech) => (
									<li
										key={tech}
										className="border-rule bg-surface-inset u-label text-text-secondary rounded-md border px-2.5 py-1.5"
									>
										{tech}
									</li>
								),
							)}
							{index > 0 && project.stack.length > 5 ? (
								<li className="border-rule bg-surface-inset u-label text-text-dim rounded-md border px-2.5 py-1.5 tabular-nums">
									+{project.stack.length - 5}
								</li>
							) : null}
						</ul>
					) : null}

					<div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
					{project.body.length > 0 ? (
						<button
							type="button"
							onClick={() => onOpenDetails(project)}
							data-analytics-event="project_view"
							data-analytics-source={`${project.slug}-details`}
							className="u-meta border-rule-strong text-text hover:border-accent hover:text-accent inline-flex min-h-11 cursor-pointer items-center justify-center rounded-lg border px-4 py-3 whitespace-nowrap transition-[scale,transform,background-color,color,border-color] duration-250 ease-(--ease-motion) hover:scale-[1.01] active:scale-[0.99]"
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
			</Reveal>
		</article>
	);
}
