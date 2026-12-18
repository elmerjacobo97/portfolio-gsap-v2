"use client";

import { useRef, useState } from "react";
import { X } from "lucide-react";
import { createPortal } from "react-dom";

import { type Resource } from "../data/resources";
import { ResourceCard } from "./resource-card";
import type { Dictionary } from "@/shared/i18n/dictionary";
import type { Locale } from "@/shared/i18n/config";
import { t } from "@/shared/i18n/t";
import { Reveal } from "@/shared/components/motion/reveal";
import { useModalDialog } from "@/shared/lib/use-modal-dialog";

const ICON_PROPS = {
	"aria-hidden": true,
	size: 16,
	strokeWidth: 1.75,
} as const;

/**
 * The list of cards plus the preview dialog, shared by the home section
 * (a short slice of `resources`) and the `/resources` page (the full list).
 */
export function ResourcesGrid({
	resources,
	locale,
	dict,
	layout = "list",
}: {
	resources: readonly Resource[];
	locale: Locale;
	dict: Dictionary["resources"];
	layout?: "list" | "grid";
}) {
	const dialogRef = useRef<HTMLDialogElement>(null);
	const [active, setActive] = useState<Resource | null>(null);

	useModalDialog(Boolean(active), dialogRef);

	return (
		<>
			<Reveal
				tall
				className={
					layout === "grid"
						? "resource-list grid grid-cols-1 gap-5 md:grid-cols-2"
						: "resource-list space-y-5"
				}
			>
				{resources.map((resource, index) => (
					<ResourceCard
						key={resource.slug}
						resource={resource}
						locale={locale}
						index={index}
						dict={dict}
						onPreview={setActive}
						layout={layout}
					/>
				))}
			</Reveal>

			{active && typeof document !== "undefined"
				? createPortal(
						<dialog
							ref={dialogRef}
							{...({ closedby: "any" } as Record<string, string>)}
							aria-label={t(active.title, locale)}
							onClose={() => setActive(null)}
							onClick={(event) => {
								if ("closedBy" in HTMLDialogElement.prototype) return;
								const dialog = dialogRef.current;
								if (!dialog || event.target !== dialog) return;
								const rect = dialog.getBoundingClientRect();
								const inside =
									rect.top <= event.clientY &&
									event.clientY <= rect.bottom &&
									rect.left <= event.clientX &&
									event.clientX <= rect.right;
								if (!inside) dialog.close();
							}}
							className="bg-surface border-rule-strong text-text backdrop:bg-scrim/80 fixed inset-0 z-[60] m-auto h-[90dvh] w-[min(64rem,92vw)] max-w-none flex-col overflow-hidden rounded-2xl border p-0 shadow-2xl open:flex"
						>
							<div className="border-rule bg-surface-inset flex items-center justify-between gap-4 border-b px-5 py-3.5">
								<p className="u-label text-text-dim truncate">
									{t(active.title, locale)}
								</p>
								<button
									type="button"
									onClick={() => dialogRef.current?.close()}
									className="u-label text-text hover:text-accent hover:bg-surface-raised inline-flex items-center gap-2 rounded-lg px-3 py-2 transition-colors duration-200"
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
