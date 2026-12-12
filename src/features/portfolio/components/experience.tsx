"use client";

import { useState } from "react";

import { ArrowLink } from "@/shared/components/ui/arrow-link";
import { professionalProjects, type Project } from "../data/projects";
import type { Dictionary } from "@/shared/i18n/dictionary";
import type { Locale } from "@/shared/i18n/config";
import { t } from "@/shared/i18n/t";
import { SectionHeader } from "@/shared/components/ui/section-header";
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

			<div className="grid-page mt-16 md:mt-20">
				<div className="border-rule col-span-12 border-t lg:col-span-10 lg:col-start-2">
					{professionalProjects().map((project, index) => (
						<article
							key={project.slug}
							className="border-rule grid grid-cols-12 gap-x-[var(--spacing-gutter)] gap-y-6 border-b py-8 md:py-10"
						>
							<div className="col-span-12 md:col-span-3">
								<p className="u-meta text-accent">
									{String(index + 1).padStart(2, "0")}
									<span aria-hidden className="text-outline mx-2">
										/
									</span>
									<span className="text-text-dim">{project.year}</span>
								</p>
								<p className="u-label text-text-dim mt-2">
									{dict.contribution}
								</p>
							</div>

							<div className="col-span-12 md:col-span-6">
								<h3 className="text-h2 u-wide">{t(project.title, locale)}</h3>
								<p className="text-body text-text-secondary mt-4 max-w-[48ch]">
									{t(project.summary, locale)}
								</p>
								<p className="u-meta text-text-dim mt-4">
									{dict.role}: {t(project.role, locale)}
									<span aria-hidden className="text-outline mx-2">
										/
									</span>
									{t(project.client, locale)}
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

								{project.stack.length > 0 ? (
									<p className="u-label text-text-dim mt-4 leading-relaxed">
										{project.stack.join(" · ")}
									</p>
								) : null}
							</div>

							<div className="col-span-12 flex flex-wrap items-end gap-3 self-end md:col-span-3 md:flex-col md:items-end">
								{project.body.length > 0 ? (
									<button
										type="button"
										onClick={() => setSelectedProject(project)}
										data-analytics-event="project_view"
										data-analytics-source={`${project.slug}-details`}
										className="u-meta border-rule-strong text-text hover:border-accent hover:text-accent inline-flex min-h-11 items-center justify-center border px-4 py-3 whitespace-nowrap transition-[background-color,color,border-color] duration-200"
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
						</article>
					))}
				</div>
			</div>

			<CaseStudyDialog
				project={selectedProject}
				locale={locale}
				labels={{
					close: dict.closeDetails,
					openLive: dict.openLive,
					openRepo: dict.openRepo,
					stackLabel: dict.stackLabel,
				}}
				onClose={() => setSelectedProject(null)}
			/>
		</section>
	);
}
