"use client";

import { useRef, useState } from "react";
import { X } from "lucide-react";
import { createPortal } from "react-dom";

import { type Resource } from "../data/resources";
import { ResourceCard } from "./resource-card";
import type { Dictionary } from "@/shared/i18n/dictionary";
import type { Locale } from "@/shared/i18n/config";
import { t } from "@/shared/i18n/t";
import { gsap, useGSAP } from "@/shared/lib/gsap";
import { DUR, EASE, OK } from "@/shared/lib/motion";
import { useScrollSmootherDialog } from "@/shared/lib/use-scroll-smoother-dialog";

const ICON_PROPS = {
	"aria-hidden": true,
	size: 16,
	strokeWidth: 1.5,
	strokeLinecap: "square",
	strokeLinejoin: "miter",
} as const;

/**
 * The list of cards plus the preview dialog, shared by the home section
 * (a short slice of `resources`) and the `/resources` page (the full list).
 * Each mount gets its own scroll-triggered entrance and its own dialog state.
 */
export function ResourcesGrid({
	resources,
	locale,
	dict,
}: {
	resources: readonly Resource[];
	locale: Locale;
	dict: Dictionary["resources"];
}) {
	const rootRef = useRef<HTMLDivElement>(null);
	const dialogRef = useRef<HTMLDialogElement>(null);
	const [active, setActive] = useState<Resource | null>(null);

	useGSAP(
		() => {
			const mm = gsap.matchMedia();

			mm.add(OK, () => {
				gsap.from(".resource-item", {
					opacity: 0,
					y: 20,
					stagger: 0.08,
					duration: DUR.base,
					ease: EASE.settle,
					immediateRender: false,
					scrollTrigger: {
						trigger: rootRef.current,
						start: "top 85%",
						once: true,
					},
				});
			});

			return () => mm.revert();
		},
		{ scope: rootRef },
	);

	useScrollSmootherDialog(Boolean(active), dialogRef);

	return (
		<>
			<div ref={rootRef} className="resource-list border-rule border-t">
				{resources.map((resource, index) => (
					<ResourceCard
						key={resource.slug}
						resource={resource}
						locale={locale}
						index={index}
						dict={dict}
						onPreview={setActive}
					/>
				))}
			</div>

			{active && typeof document !== "undefined"
				? createPortal(
						<dialog
							ref={dialogRef}
							aria-label={t(active.title, locale)}
							onClose={() => setActive(null)}
							onClick={(event) => {
								if (event.target === event.currentTarget) {
									dialogRef.current?.close();
								}
							}}
							className="bg-surface border-rule-strong text-text backdrop:bg-scrim/80 fixed inset-0 z-[60] m-auto h-[90dvh] w-[min(64rem,92vw)] max-w-none flex-col border p-0 open:flex"
						>
							<div className="border-rule flex items-center justify-between gap-4 border-b px-4 py-3">
								<p className="u-label text-text-dim truncate">
									{t(active.title, locale)}
								</p>
								<button
									type="button"
									onClick={() => dialogRef.current?.close()}
									className="u-label text-text hover:text-accent inline-flex items-center gap-2 py-2 transition-colors duration-200"
								>
									{dict.closeLabel}
									<X {...ICON_PROPS} />
								</button>
							</div>
							<iframe
								src={`${active.file}#toolbar=1&navpanes=0`}
								title={t(active.title, locale)}
								className="min-h-0 w-full flex-1 border-0"
							/>
						</dialog>,
						document.body,
					)
				: null}
		</>
	);
}
