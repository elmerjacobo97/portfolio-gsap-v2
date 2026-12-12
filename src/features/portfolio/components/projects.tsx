'use client'

import { useRef, useState } from 'react'

import { personalProjects, type Project } from '../data/projects'
import type { Dictionary } from '@/shared/i18n/dictionary'
import type { Locale } from '@/shared/i18n/config'
import { CaseStudyDialog } from './case-study-dialog'
import { ProjectCard } from './project-card'
import { gsap, useGSAP } from '@/shared/lib/gsap'
import { DUR, EASE, OK } from '@/shared/lib/motion'
import { SectionHeader } from '@/shared/components/ui/section-header'

export function Projects({
  dict,
  locale,
}: {
	dict: Dictionary['projects']
	locale: Locale
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(OK, () => {
        const container = containerRef.current
        if (!container) return

        const cards = Array.from(container.querySelectorAll<HTMLElement>('.project-card'))

        cards.forEach((card) => {
          // Keep cards already at or above the reveal line visible on hydration.
          if (card.getBoundingClientRect().top <= window.innerHeight * 0.82) return

          gsap.fromTo(
            card,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: DUR.slow,
              ease: EASE.brutal,
              scrollTrigger: { trigger: card, start: 'top 82%', once: true },
            },
          )
        })
      })

      return () => mm.revert()
    },
    { scope: containerRef },
  )

  return (
    <section id="projects" className="py-[var(--spacing-section)]">
      <div className="grid-page">
        <SectionHeader index={dict.index} title={dict.title} lead={dict.lead} />
      </div>

      <div
        ref={containerRef}
        className="grid-page mt-16 gap-y-16 md:mt-20 md:gap-y-24 lg:gap-y-[12vh]"
      >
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
          close: dict.closeDetails,
          openLive: dict.openLive,
          openRepo: dict.openRepo,
          stackLabel: dict.stackLabel,
        }}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
