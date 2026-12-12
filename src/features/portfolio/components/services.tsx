"use client";

import { useRef, useState } from "react";
import { ArrowDown, ChevronDown } from "lucide-react";

import { services } from "../data/services";
import type { Dictionary } from "@/shared/i18n/dictionary";
import type { Locale } from "@/shared/i18n/config";
import { t } from "@/shared/i18n/t";
import { cn } from "@/shared/lib/cn";
import { requestContactScope } from "@/shared/lib/contact-scope";
import { gsap, ScrollSmoother, useGSAP } from "@/shared/lib/gsap";
import { DUR, EASE, REDUCED, hoverDuration } from "@/shared/lib/motion";
import { SectionHeader } from "@/shared/components/ui/section-header";

export function Services({
	dict,
	locale,
}: {
	dict: Dictionary["services"];
	locale: Locale;
}) {
	const [active, setActive] = useState(0);
	const rootRef = useRef<HTMLElement>(null);
	const transitionRef = useRef<gsap.core.Timeline | null>(null);
	const mobileScrollTimeoutRef = useRef<number | null>(null);

	useGSAP(
		() => {
			const panels = gsap.utils.toArray<HTMLElement>(".service-panel");
			panels.forEach((panel, index) => {
				gsap.set(panel, {
					autoAlpha: index === 0 ? 1 : 0,
					clipPath: index === 0 ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
					zIndex: index === 0 ? 2 : 1,
				});
			});

			return () => {
				transitionRef.current?.kill();
				if (mobileScrollTimeoutRef.current !== null) {
					window.clearTimeout(mobileScrollTimeoutRef.current);
				}
			};
		},
		{ scope: rootRef },
	);

	const { contextSafe } = useGSAP({ scope: rootRef });
	const scrollToMobilePanel = contextSafe((panel: HTMLElement, smooth: boolean) => {
		ScrollSmoother.get()?.scrollTo(panel, smooth, "top 18%");
	});

	const handleQuote = (
		event: React.MouseEvent<HTMLAnchorElement>,
		scopeIndex: number,
	) => {
		if (
			event.metaKey ||
			event.ctrlKey ||
			event.shiftKey ||
			event.altKey ||
			event.button !== 0
		) {
			return;
		}

		event.preventDefault();
		requestContactScope(scopeIndex);
		window.history.replaceState(null, "", "#contact");

		const target = document.getElementById("contact");
		if (!target) return;

		const reduced = window.matchMedia(REDUCED).matches;
		const smoother = ScrollSmoother.get();

		if (smoother) {
			smoother.scrollTo(target, !reduced, "top top");
		} else {
			target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
		}
	};

	const selectService = (next: number, root: HTMLElement) => {
		if (next === active) return;

		const panels = gsap.utils.toArray<HTMLElement>(
			root.querySelectorAll(".service-panel"),
		);
		const indicators = gsap.utils.toArray<HTMLElement>(
			root.querySelectorAll(".service-indicator"),
		);
		const outgoing = panels[active];
		const incoming = panels[next];
		const reduced = window.matchMedia(REDUCED).matches;

		if (!outgoing || !incoming) return;
		transitionRef.current?.kill();
		panels.forEach((panel, index) => {
			if (index === active || index === next) return;
			gsap.set(panel, {
				autoAlpha: 0,
				clipPath: "inset(100% 0% 0% 0%)",
				clearProps: "transform",
				zIndex: 1,
			});
		});

		const timeline = gsap.timeline({
			defaults: { overwrite: "auto" },
			onComplete: () => {
				panels.forEach((panel, index) => {
					if (index === next) return;
					gsap.set(panel, {
						autoAlpha: 0,
						clipPath: "inset(100% 0% 0% 0%)",
						clearProps: "transform",
						zIndex: 1,
					});
				});
				gsap.set(incoming, { clearProps: "transform", zIndex: 2 });
			},
		});

		timeline
			.set(incoming, {
				autoAlpha: 1,
				clipPath: "inset(100% 0% 0% 0%)",
				y: 22,
				zIndex: 3,
			})
			.to(
				outgoing,
				{
					clipPath: "inset(0% 0% 100% 0%)",
					y: -18,
					duration: reduced ? 0 : DUR.fast + 0.05,
					ease: EASE.retreat,
				},
				0,
			)
			.to(
				incoming,
				{
					clipPath: "inset(0% 0% 0% 0%)",
					y: 0,
					duration: reduced ? 0 : DUR.base + 0.1,
					ease: EASE.brutal,
				},
				reduced ? 0 : 0.12,
			)
			.to(
				indicators,
				{
					scaleX: (index) => (index === next ? 1 : 0),
					transformOrigin: (index) =>
						index === next ? "left center" : "right center",
					duration: reduced ? 0 : DUR.fast,
					ease: EASE.sweep,
				},
				0,
			)
			.from(
				incoming.querySelectorAll(".service-panel-copy > *"),
				{
					opacity: 0,
					y: 18,
					stagger: 0.05,
					duration: reduced ? 0 : DUR.fast,
					ease: EASE.settle,
				},
				reduced ? 0 : 0.3,
			)
			.from(
				incoming.querySelectorAll(".service-deliverable"),
				{
					opacity: 0,
					x: 14,
					stagger: 0.04,
					duration: reduced ? 0 : DUR.fast,
					ease: EASE.sweep,
				},
				reduced ? 0 : 0.42,
			)
			.fromTo(
				incoming.querySelectorAll(".service-panel-cta"),
				{ opacity: 0, y: 12 },
				{
					opacity: 1,
					y: 0,
					duration: reduced ? 0 : DUR.fast,
					ease: EASE.settle,
				},
				reduced ? 0 : 0.5,
			);

		transitionRef.current = timeline;
		setActive(next);

		if (mobileScrollTimeoutRef.current !== null) {
			window.clearTimeout(mobileScrollTimeoutRef.current);
		}

		if (window.innerWidth < 1024) {
			const mobilePanel = root.querySelector<HTMLElement>(
				`#service-panel-${services[next].code}-mobile`,
			);
			if (mobilePanel) {
				mobileScrollTimeoutRef.current = window.setTimeout(
					() => {
						scrollToMobilePanel(mobilePanel, !reduced);
						mobileScrollTimeoutRef.current = null;
					},
					reduced ? 0 : 520,
				);
			}
		}
	};

	const enterTab = contextSafe((button: HTMLButtonElement) => {
		if (button.getAttribute("aria-expanded") === "true") return;
		gsap.to(button.querySelector(".service-title"), {
			x: 8,
			duration: hoverDuration(DUR.fast),
			ease: EASE.sweep,
			overwrite: "auto",
		});
	});

	const leaveTab = contextSafe((button: HTMLButtonElement) => {
		gsap.to(button.querySelector(".service-title"), {
			x: 0,
			duration: hoverDuration(DUR.fast),
			ease: EASE.sweep,
			overwrite: "auto",
		});
	});

	return (
		<section
			id="services"
			ref={rootRef}
			className="border-rule border-t py-[var(--spacing-section)]"
		>
			<div className="grid-page">
				<SectionHeader index={dict.index} title={dict.title} lead={dict.lead} />
			</div>

			<div className="grid-page mt-12 items-stretch md:mt-16 lg:mt-20">
				<div className="border-rule col-span-12 flex flex-col border-t lg:col-span-5">
					{services.map((service, index) => {
						const selected = index === active;
						const mobilePanelId = `service-panel-${service.code}-mobile`;
						const desktopPanelId = `service-panel-${service.code}-desktop`;

						return (
							<div key={service.code} className="flex flex-col lg:flex-1">
								<button
									id={`service-button-${service.code}`}
									type="button"
									aria-expanded={selected}
									aria-controls={`${mobilePanelId} ${desktopPanelId}`}
									onClick={(event) =>
										selectService(index, event.currentTarget.closest("section")!)
									}
									onMouseEnter={(event) => enterTab(event.currentTarget)}
									onMouseLeave={(event) => leaveTab(event.currentTarget)}
									onFocus={(event) => enterTab(event.currentTarget)}
									onBlur={(event) => leaveTab(event.currentTarget)}
									className="border-rule group relative grid w-full grid-cols-[3rem_1fr_auto] items-center gap-4 overflow-hidden border-b py-5 text-left md:grid-cols-[4rem_1fr_auto] lg:flex-1 lg:py-8"
								>
									<span
										aria-hidden
										className="service-indicator bg-accent-fill absolute inset-x-0 bottom-0 block h-0.5 origin-left"
										style={{ transform: `scaleX(${index === 0 ? 1 : 0})` }}
									/>
									<span
										className={cn(
											"u-meta transition-colors duration-300",
											selected ? "text-accent" : "text-text-dim",
										)}
									>
										{service.code}
									</span>
									<span
										className={cn(
											"service-title text-h3 u-wide transition-colors duration-300",
											selected
								? "text-text"
								: "text-text-secondary group-hover:text-text",
										)}
									>
										{t(service.title, locale)}
									</span>
									<ChevronDown
										aria-hidden
										size={16}
										strokeWidth={1.5}
										strokeLinecap="square"
										strokeLinejoin="miter"
										className={cn(
											"transition-transform duration-500",
											selected ? "text-accent rotate-180" : "text-text-dim",
										)}
									/>
								</button>

								<div
									id={mobilePanelId}
									role="region"
									aria-labelledby={`service-button-${service.code}`}
									aria-hidden={!selected}
									inert={!selected}
									className={cn(
										"grid overflow-hidden transition-[grid-template-rows] duration-500 ease-[var(--ease-brutal)] motion-reduce:transition-none lg:hidden",
										selected ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
									)}
								>
									<div className="min-h-0 overflow-hidden">
										<div className="border-rule bg-surface-inset border-b px-6 py-6 sm:px-10">
											<ServiceDetails
												service={service}
												dict={dict}
												locale={locale}
												onQuote={handleQuote}
											/>
										</div>
									</div>
								</div>
							</div>
						);
					})}
				</div>

				<div className="border-rule bg-surface-inset relative col-span-12 hidden overflow-hidden border-x border-b lg:col-span-7 lg:grid lg:min-h-[42rem] lg:border-t lg:border-l-0">
					<span className="plate-bed absolute inset-0 opacity-40" />
					{services.map((service, index) => {
						const selected = index === active;

						return (
							<article
								key={service.code}
								id={`service-panel-${service.code}-desktop`}
								aria-labelledby={`service-button-${service.code}`}
								aria-hidden={!selected}
								inert={!selected}
								className={cn(
									"service-panel col-start-1 row-start-1 hidden flex-col justify-between p-6 sm:p-10 lg:flex lg:p-12",
									selected ? "pointer-events-auto" : "pointer-events-none",
								)}
							>
								<ServiceDetails
									service={service}
									dict={dict}
									locale={locale}
									onQuote={handleQuote}
								/>
							</article>
						);
					})}
				</div>
			</div>

			<div className="grid-page mt-12 md:mt-16">
				<div className="border-rule bg-surface-inset col-span-12 grid grid-cols-12 gap-x-[var(--spacing-gutter)] gap-y-6 border p-6 sm:p-8 lg:p-10">
					<p className="u-label text-accent col-span-12 lg:col-span-3 lg:pt-1">
						{dict.fitTitle}
					</p>
					<ul className="border-rule col-span-12 grid gap-6 border-t pt-6 md:grid-cols-3 md:gap-8 lg:col-span-9 lg:border-t-0 lg:pt-0">
						{dict.fit.map((item, index) => (
							<li
								key={item}
								className="border-rule flex flex-col gap-3 border-b pb-5 last:border-b-0 last:pb-0 md:border-r md:border-b-0 md:pr-6 md:pb-0 md:last:border-r-0 md:last:pr-0"
							>
								<span className="u-meta text-accent">
									{String(index + 1).padStart(2, "0")}
								</span>
								<p className="text-body text-text-secondary max-w-[34ch]">
									{item}
								</p>
							</li>
						))}
					</ul>
				</div>
			</div>
		</section>
	);
}

function ServiceDetails({
	service,
	dict,
	locale,
	onQuote,
}: {
	service: (typeof services)[number];
	dict: Dictionary["services"];
	locale: Locale;
	onQuote: (
		event: React.MouseEvent<HTMLAnchorElement>,
		scopeIndex: number,
	) => void;
}) {
	return (
		<>
			<div className="service-panel-copy relative z-10">
				<div className="flex items-start justify-between gap-6">
					<p className="u-label text-accent">
						{dict.modeLabel} / {service.code}
					</p>
					<span
						aria-hidden
						className="u-wide text-[clamp(4rem,12cqw,9rem)] leading-[0.7] text-transparent [-webkit-text-stroke:1px_var(--color-accent-fill)]"
					>
						{service.code}
					</span>
				</div>

				<h3 className="text-h1 u-wide mt-12 max-w-[13ch]">
					{t(service.title, locale)}
				</h3>
				<p className="text-lead text-text-secondary mt-6 max-w-[42ch]">
					{t(service.pitch, locale)}
				</p>
			</div>

			<div className="service-panel-deliverables relative z-10 mt-12 lg:grid lg:grid-cols-[8rem_1fr] lg:gap-8">
				<p className="u-label mb-4 lg:mb-0">{dict.deliverables}</p>
				<ul className="border-rule border-t">
					{t(service.deliverables, locale).map((item) => (
						<li
							key={item}
							className="service-deliverable text-body text-text-secondary border-rule flex gap-4 border-b py-3"
						>
							<span aria-hidden className="text-accent">
								/
							</span>
							{item}
						</li>
					))}
				</ul>
			</div>

			<div className="service-panel-cta border-rule relative z-10 mt-10 border-t pt-6">
				<a
					href="#contact"
					onClick={(event) => onQuote(event, service.scopeIndex)}
					data-analytics-event="contact_cta_click"
					data-analytics-source={`service-${service.code}`}
					className="group/arrow-link u-meta bg-accent-fill !text-on-accent hover:bg-accent-fill/90 hover:!text-on-accent focus-visible:!outline-text inline-flex min-h-11 items-center justify-center gap-2 px-4 py-3 whitespace-nowrap transition-[background-color,color] duration-200"
				>
					<span>{dict.cta}</span>
					<ArrowDown
						aria-hidden
						size={16}
						strokeWidth={1.5}
						strokeLinecap="square"
						strokeLinejoin="miter"
						className="inline-block transition-transform duration-300 ease-(--ease-brutal) group-hover/arrow-link:translate-y-1 group-focus-visible/arrow-link:translate-y-1"
					/>
				</a>
			</div>
		</>
	);
}
