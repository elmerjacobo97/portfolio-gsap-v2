"use client";

import Image from "next/image";
import { Fragment, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

import { formatMetricValue, type Project } from "../data/projects";
import type { Locale } from "@/shared/i18n/config";
import { t } from "@/shared/i18n/t";
import { ArrowLink } from "@/shared/components/ui/arrow-link";
import { useModalDialog } from "@/shared/lib/use-modal-dialog";
import { MediaPlate } from "./media-plate";

const INLINE_COMMAND_PATTERN =
	/(^|[\s(])(\/[a-z][a-z0-9-]*|--[a-z][a-z0-9-]*)/g;

function renderFormattedText(text: string) {
	const parts: React.ReactNode[] = [];
	let lastIndex = 0;

	for (const match of text.matchAll(INLINE_COMMAND_PATTERN)) {
		const matchIndex = match.index ?? 0;
		const prefix = match[1];
		const token = match[2];
		const tokenStart = matchIndex + prefix.length;

		if (tokenStart > lastIndex) {
			parts.push(
				<Fragment key={`t-${lastIndex}`}>
					{text.slice(lastIndex, tokenStart)}
				</Fragment>,
			);
		}

		parts.push(
			<code
				key={`c-${tokenStart}`}
				className="bg-surface-raised border-rule-strong text-accent inline-block rounded-md border px-1.5 py-0.5 align-baseline font-mono text-[0.85em] leading-none font-medium"
			>
				{token}
			</code>,
		);

		lastIndex = tokenStart + token.length;
	}

	if (parts.length === 0) return text;
	if (lastIndex < text.length) {
		parts.push(
			<Fragment key={`t-${lastIndex}`}>{text.slice(lastIndex)}</Fragment>,
		);
	}

	return parts;
}

export function CaseStudyDialog({
	project,
	locale,
	labels,
	onClose,
}: {
	project: Project | null;
	locale: Locale;
	labels: {
		close: string;
		openLive: string;
		openRepo: string;
		stackLabel: string;
	};
	onClose: () => void;
}) {
	const dialogRef = useRef<HTMLDialogElement>(null);

	useModalDialog(Boolean(project), dialogRef);

	if (!project || typeof document === "undefined") return null;

	return createPortal(
		<dialog
			ref={dialogRef}
			{...({ closedby: "any" } as Record<string, string>)}
			aria-labelledby="case-study-dialog-title"
			onClose={onClose}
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
			className="bg-canvas border-rule-strong text-text backdrop:bg-scrim/80 backdrop:backdrop-blur-md fixed inset-0 z-[60] m-auto h-[92dvh] max-h-none w-[min(64rem,94vw)] max-w-none flex-col overflow-hidden rounded-2xl border p-0 shadow-2xl open:flex"
		>
			<div className="border-rule bg-surface-inset flex items-center justify-between gap-4 border-b px-6 py-4 sm:px-8">
				<p className="u-label text-text-dim truncate">
					{t(project.client, locale)} / {project.year}
				</p>
				<button
					type="button"
					autoFocus
					onClick={() => dialogRef.current?.close()}
					className="u-label border-rule-strong text-text hover:text-accent hover:bg-surface-raised inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg border px-3 py-2 transition-colors duration-200"
				>
					{labels.close}
					<X aria-hidden size={16} strokeWidth={1.75} />
				</button>
			</div>

			<div className="min-h-0 flex-1 overflow-y-auto px-6 py-8 sm:px-10 sm:py-10">
				<p className="u-label text-accent">{t(project.role, locale)}</p>
				<h2 id="case-study-dialog-title" className="text-h1 u-wide mt-3">
					{t(project.title, locale)}
				</h2>
				<p className="text-lead text-text mt-4 max-w-[54ch]">
					{t(project.tagline, locale)}
				</p>
				<p className="text-body text-text-secondary mt-3 max-w-[62ch]">
					{t(project.summary, locale)}
				</p>

				{project.metrics.length > 0 ? (
					<dl className="bg-surface-inset border-rule divide-rule mt-8 grid grid-cols-1 divide-y overflow-hidden rounded-xl border sm:grid-flow-col sm:auto-cols-fr sm:divide-x sm:divide-y-0">
						{project.metrics.map((metric) => (
							<div
								key={t(metric.label, locale)}
								className="flex flex-col gap-1.5 px-5 py-4"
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

				{project.cover ? (
					<MediaPlate project={project} locale={locale} className="mt-8" />
				) : null}

				{project.gallery.length > 0 ? (
					<div className="mt-6 grid gap-4 sm:grid-cols-2">
						{project.gallery.map((item) => (
							<div
								key={item.src}
								className="bg-surface border-rule overflow-hidden rounded-xl border"
							>
								<Image
									src={item.src}
									width={item.width}
									height={item.height}
									alt={item.alt[locale]}
									sizes="(max-width: 768px) 100vw, 45vw"
									className="size-full object-cover"
								/>
							</div>
						))}
					</div>
				) : null}

				{project.body.length > 0 ? (
					<div className="mt-10 space-y-6">
						{project.body.map((block, index) => {
							const key = `${project.slug}-block-${index}`;

							if (block.kind === "heading") {
								return (
									<h3
										key={key}
										className="u-label text-accent border-rule border-t pt-6"
									>
										{t(block.text, locale)}
									</h3>
								);
							}

							if (block.kind === "para") {
								return (
									<p
										key={key}
										className="text-body text-text-secondary max-w-[62ch]"
									>
										{renderFormattedText(t(block.text, locale))}
									</p>
								);
							}

							return (
								<ul key={key} className="border-rule border-t">
									{block.items.map((item, itemIndex) => {
										const text = t(item, locale);
										return (
											<li
												key={text}
												className="text-body text-text-secondary border-rule flex items-baseline gap-4 border-b py-3"
											>
												<span
													aria-hidden
													className="u-label text-text-dim shrink-0 tabular-nums"
												>
													{String(itemIndex + 1).padStart(2, "0")}
												</span>
												<span>{renderFormattedText(text)}</span>
											</li>
										);
									})}
								</ul>
							);
						})}
					</div>
				) : null}

				{project.stack.length > 0 ? (
					<div className="border-rule mt-10 border-t pt-6">
						<p className="u-label text-text-dim">{labels.stackLabel}</p>
						<ul className="mt-4 flex flex-wrap gap-2">
							{project.stack.map((tech) => (
								<li
									key={tech}
									className="bg-surface-inset border-rule text-text-secondary u-label rounded-md border px-2.5 py-1.5"
								>
									{tech}
								</li>
							))}
						</ul>
					</div>
				) : null}
			</div>

			{project.liveUrl || project.repoUrl ? (
				<div className="border-rule bg-surface-inset flex flex-wrap items-center gap-3 border-t px-6 py-4 sm:px-8">
					{project.liveUrl ? (
						<ArrowLink
							href={project.liveUrl}
							external
							tone="action"
							analyticsEvent="project_view"
							analyticsSource={`${project.slug}-live`}
							className="u-meta"
						>
							{labels.openLive}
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
							{labels.openRepo}
						</ArrowLink>
					) : null}
				</div>
			) : null}
		</dialog>,
		document.body,
	);
}
