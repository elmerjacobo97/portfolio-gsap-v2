"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ChevronDown, List } from "lucide-react";

import { cn } from "@/shared/lib/cn";
import {
	INTERACTION_TRANSITION,
	prefersReducedMotion,
} from "@/shared/lib/motion";

export interface PageHeading {
	id: string;
	text: string;
	level: 2 | 3;
}

const ACTIVE_OFFSET_PX = 148;

function useActiveHeading(headings: PageHeading[]) {
	const [activeId, setActiveId] = useState<string | null>(null);

	useEffect(() => {
		if (headings.length < 2) return;

		const elements = headings
			.map((heading) => document.getElementById(heading.id))
			.filter((el): el is HTMLElement => el !== null);

		if (elements.length === 0) return;

		let frame = 0;

		const update = () => {
			frame = 0;

			const atBottom =
				window.scrollY + window.innerHeight >=
				document.documentElement.scrollHeight - 24;
			if (atBottom) {
				setActiveId(elements[elements.length - 1].id);
				return;
			}

			let current: string | null = null;
			for (const el of elements) {
				if (el.getBoundingClientRect().top <= ACTIVE_OFFSET_PX) {
					current = el.id;
				} else {
					break;
				}
			}

			setActiveId(current ?? elements[0].id);
		};

		const onScroll = () => {
			if (frame) return;
			frame = window.requestAnimationFrame(update);
		};

		const syncInitial = () => {
			frame = 0;
			const initialHash = window.location.hash.slice(1);
			if (initialHash && elements.some((el) => el.id === initialHash)) {
				setActiveId(initialHash);
			} else {
				update();
			}
		};

		frame = window.requestAnimationFrame(syncInitial);

		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll, { passive: true });

		return () => {
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
			window.cancelAnimationFrame(frame);
		};
	}, [headings]);

	return { activeId, setActiveId };
}

function navigateToHeading(
	event: React.MouseEvent<HTMLAnchorElement>,
	id: string,
	onActivated?: () => void,
) {
	if (
		event.metaKey ||
		event.ctrlKey ||
		event.shiftKey ||
		event.altKey ||
		event.button !== 0
	) {
		return;
	}

	const target = document.getElementById(id);
	if (!target) return;

	event.preventDefault();
	const reduced = prefersReducedMotion();

	window.history.replaceState(null, "", `#${id}`);
	target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
	onActivated?.();
}

interface TableOfContentsProps {
	title: string;
	headings: PageHeading[];
}

export function MobileTableOfContents({
	title,
	headings,
}: TableOfContentsProps) {
	const [open, setOpen] = useState(false);
	const panelId = useId();
	const triggerRef = useRef<HTMLButtonElement>(null);
	const { activeId, setActiveId } = useActiveHeading(headings);

	useEffect(() => {
		if (!open) return;

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				setOpen(false);
				triggerRef.current?.focus();
			}
		};

		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [open]);

	if (headings.length < 2) return null;

	const activeHeading = headings.find((h) => h.id === activeId);

	return (
		<div className="bg-canvas/85 border-rule sticky top-16 z-30 border-b backdrop-blur-md lg:hidden">
			<div className="page-pad relative">
				<button
					ref={triggerRef}
					type="button"
					aria-expanded={open}
					aria-controls={panelId}
					onClick={() => setOpen((prev) => !prev)}
					className="flex h-11 w-full items-center justify-between gap-4 text-left"
				>
					<span className="flex min-w-0 items-center gap-2">
						<List
							aria-hidden
							size={14}
							strokeWidth={1.75}
							className="text-text-dim shrink-0"
						/>
						<span className="text-text-dim truncate text-xs">
							{activeHeading?.text ?? title}
						</span>
					</span>

					<span className="u-label text-text inline-flex shrink-0 items-center gap-1.5 tracking-[0.14em]">
						<span>{title}</span>
						<ChevronDown
							aria-hidden
							size={14}
							strokeWidth={1.75}
							className={cn(
								"text-text-dim transition-transform duration-200",
								open && "text-accent rotate-180",
							)}
						/>
					</span>
				</button>

				<AnimatePresence>
					{open ? (
						<>
							<m.div
								aria-hidden
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								exit={{ opacity: 0 }}
								transition={INTERACTION_TRANSITION}
								onClick={() => setOpen(false)}
								className="bg-canvas/60 fixed inset-x-0 top-[6.75rem] bottom-0 z-20 backdrop-blur-[2px]"
							/>

							<m.nav
								id={panelId}
								aria-label={title}
								initial={{ opacity: 0, y: -6 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: -6 }}
								transition={INTERACTION_TRANSITION}
								className="bg-surface-inset border-rule absolute inset-x-[var(--spacing-gutter)] top-full z-30 mt-2 overflow-hidden rounded-xl border shadow-2xl"
							>
								<ol className="max-h-[min(60vh,26rem)] space-y-0.5 overflow-y-auto px-3 py-3">
									{headings.map((heading) => {
										const isActive = activeId === heading.id;
										return (
											<li key={heading.id}>
												<a
													href={`#${heading.id}`}
													aria-current={isActive ? "location" : undefined}
													onClick={(event) =>
														navigateToHeading(event, heading.id, () => {
															setActiveId(heading.id);
															setOpen(false);
														})
													}
													className={cn(
														"block rounded-lg py-2 pr-3 text-[0.875rem] leading-snug transition-colors duration-200",
														heading.level === 3 ? "pl-7" : "pl-3",
														isActive
															? "bg-surface-raised text-accent font-medium"
															: "text-text-secondary hover:bg-surface/60 hover:text-text",
													)}
												>
													{heading.text}
												</a>
											</li>
										);
									})}
								</ol>
							</m.nav>
						</>
					) : null}
				</AnimatePresence>
			</div>
		</div>
	);
}

export function DesktopTableOfContents({
	title,
	headings,
}: TableOfContentsProps) {
	const { activeId, setActiveId } = useActiveHeading(headings);

	if (headings.length < 2) return null;

	return (
		<aside className="hidden min-w-0 lg:col-span-4 lg:col-start-9 lg:block xl:col-span-3 xl:col-start-10">
			<nav
				aria-label={title}
				className="sticky top-28 max-h-[calc(100vh-8.5rem)] overflow-y-auto pr-2"
			>
				<p className="u-label text-text mb-4">{title}</p>

				<ol className="border-rule relative border-l">
					{headings.map((heading) => {
						const isActive = activeId === heading.id;
						return (
							<li key={heading.id}>
								<a
									href={`#${heading.id}`}
									aria-current={isActive ? "location" : undefined}
									onClick={(event) =>
										navigateToHeading(event, heading.id, () => {
											setActiveId(heading.id);
										})
									}
									className={cn(
										"-ml-px block border-l-2 py-1.5 text-[0.8125rem] leading-[1.45] transition-colors duration-200",
										heading.level === 3 ? "pl-7" : "pl-4",
										isActive
											? "border-accent text-accent font-medium"
											: "text-text-dim hover:text-text border-transparent",
									)}
								>
									{heading.text}
								</a>
							</li>
						);
					})}
				</ol>
			</nav>
		</aside>
	);
}
