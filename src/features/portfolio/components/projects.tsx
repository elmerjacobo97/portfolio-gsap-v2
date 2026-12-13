"use client";

import { useState } from "react";

import { personalProjects, type Project } from "../data/projects";
import type { Dictionary } from "@/shared/i18n/dictionary";
import type { Locale } from "@/shared/i18n/config";
import { CaseStudyDialog } from "./case-study-dialog";
import { ProjectCard } from "./project-card";
import { SectionHeader } from "@/shared/components/ui/section-header";

export function Projects({
	dict,
	locale,
}: {
	dict: Dictionary["projects"];
	locale: Locale;
}) {
	const [selectedProject, setSelectedProject] = useState<Project | null>(null);

	return (
		<section
			id="projects"
			className="border-rule border-t py-[var(--spacing-section)]"
		>
			<div className="grid-page">
				<SectionHeader index={dict.index} title={dict.title} lead={dict.lead} />
			</div>

			<div className="grid-page mt-16 gap-y-16 md:mt-20 md:gap-y-24 lg:gap-y-[12vh]">
				{personalProjects().map((project, i) => (
					<ProjectCard
						key={project.slug}
						project={project}
						locale={locale}
						index={i}
						viewDetailsLabel={dict.viewDetails}
						openLiveLabel={dict.openLive}
						openRepoLabel={dict.openRepo}
						onOpenDetails={setSelectedProject}
					/>
				))}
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
