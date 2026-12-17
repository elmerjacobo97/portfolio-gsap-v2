"use client";

import { useState } from "react";

import { Reveal } from "@/shared/components/motion/reveal";
import { ArrowLink } from "@/shared/components/ui/arrow-link";
import { SectionHeader } from "@/shared/components/ui/section-header";
import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionary";
import { t } from "@/shared/i18n/t";
import {
	formatMetricValue,
	professionalProjects,
	type Project,
} from "../data/projects";
import { CaseStudyDialog } from "./case-study-dialog";

export function Experience({
	dict,
	locale,
}: {
	dict: Dictionary["experience"];
	locale: Locale;
}) {
	const [selectedProject, setSelectedProject] = useState<Project | null>(null);

	return (
		<section
			id="experience"
			aria-label={dict.title}
			className="border-rule border-t py-[var(--spacing-section)]"
		>
			<div className="grid-page">
				<SectionHeader index={dict.index} title={dict.title} lead={dict.lead} />
			</div>

			<div className="grid-page mt-12 md:mt-16">
				<div className="col-span-12 space-y-5 lg:col-span-10 lg:col-start-2">
					{professionalProjects().map((project, index) => (
						<Reveal
							key={project.slug}
							as="article"
							className="experience-row border-rule bg-surface-inset hover:border-rule-strong relative grid grid-cols-12 gap-x-[var(--spacing-gutter)] gap-y-6 rounded-2xl border p-6 transition-colors duration-250 sm:p-8 lg:p-10"
						>
							<div className="col-span-12 md:col-span-3">
								<p className="u-meta text-accent">
									{String(index + 1).padStart(2, "0")}
									<span aria-hidden className="text-outline mx-2">
										/
									</span>
									<span className="text-text-dim">{project.year}</span>
								</p>
								<p className="text-body text-text mt-3 font-medium">
									{t(project.client, locale)}
								</p>
								<p className="u-label text-text-dim mt-1.5">
									{t(project.role, locale)}
								</p>
							</div>

							<div className="col-span-12 md:col-span-9">
								<h3 className="text-h2 u-wide">
									{project.body.length > 0 ? (
										<button
											type="button"
											onClick={() => setSelectedProject(project)}
											data-analytics-event="project_view"
											data-analytics-source={`${project.slug}-title`}
											className="decoration-accent hover:text-accent cursor-pointer text-left underline-offset-4 transition-colors duration-250 hover:underline focus-visible:underline"
										>
											{t(project.title, locale)}
										</button>
									) : project.liveUrl ? (
										<a
											href={project.liveUrl}
											target="_blank"
											rel="noopener noreferrer"
											className="decoration-accent hover:text-accent underline-offset-4 transition-colors duration-250 hover:underline focus-visible:underline"
										>
											{t(project.title, locale)}
										</a>
									) : (
										t(project.title, locale)
									)}
								</h3>
								<p className="text-body text-text-secondary mt-4 max-w-[58ch]">
									{t(project.summary, locale)}
								</p>

								{project.metrics.length > 0 ? (
									<dl className="bg-surface border-rule divide-rule mt-6 grid max-w-2xl grid-cols-1 divide-y overflow-hidden rounded-xl border sm:grid-flow-col sm:auto-cols-fr sm:divide-x sm:divide-y-0">
										{project.metrics.map((metric) => (
											<div
												key={t(metric.label, locale)}
												className="flex flex-col gap-1 px-4 py-3.5"
											>
												<dt className="u-label text-text-dim">
													{t(metric.label, locale)}
												</dt>
												<dd className="text-h3 u-wide text-accent">
													{formatMetricValue(metric.value, locale)}
												</dd>
											</div>
										))}
									</dl>
								) : null}

								{project.stack.length > 0 ? (
									<ul
										aria-label={dict.stackLabel}
										className="mt-5 flex flex-wrap gap-2"
									>
										{project.stack.map((tech) => (
											<li
												key={tech}
												className="border-rule bg-surface u-label text-text-secondary rounded-md border px-2.5 py-1.5"
											>
												{tech}
											</li>
										))}
									</ul>
								) : null}

								<div className="mt-7 flex flex-wrap items-center gap-3">
									{project.body.length > 0 ? (
										<button
											type="button"
											onClick={() => setSelectedProject(project)}
											data-analytics-event="project_view"
											data-analytics-source={`${project.slug}-details`}
											className="u-meta border-rule-strong text-text hover:border-accent hover:text-accent inline-flex min-h-11 cursor-pointer items-center justify-center rounded-lg border px-4 py-3 whitespace-nowrap transition-[scale,transform,background-color,color,border-color] duration-250 ease-(--ease-motion) hover:scale-[1.01] active:scale-[0.99]"
										>
											{dict.viewDetails}
										</button>
									) : null}
									{project.liveUrl ? (
										<ArrowLink
											href={project.liveUrl}
											external
											tone="action"
											analyticsEvent="project_view"
											analyticsSource={`${project.slug}-live`}
											className="u-meta"
										>
											{dict.openLive}
										</ArrowLink>
									) : null}
									{project.repoUrl ? (
										<ArrowLink
											href={project.repoUrl}
											external
											tone={project.liveUrl ? "outline" : "action"}
											analyticsEvent="project_view"
											analyticsSource={`${project.slug}-repo`}
											className="u-meta"
										>
											{dict.openRepo}
										</ArrowLink>
									) : null}
								</div>
							</div>
						</Reveal>
					))}
				</div>
			</div>

			<CaseStudyDialog
				project={selectedProject}
				locale={locale}
				labels={{
					close: dict.close,
					openLive: dict.openLive,
					openRepo: dict.openRepo,
					stackLabel: dict.stackLabel,
				}}
				onClose={() => setSelectedProject(null)}
			/>
		</section>
	);
}
