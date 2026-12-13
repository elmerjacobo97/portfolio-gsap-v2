"use client";

import { useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, ChevronDown } from "lucide-react";

import { services } from "../data/services";
import type { Dictionary } from "@/shared/i18n/dictionary";
import type { Locale } from "@/shared/i18n/config";
import { t } from "@/shared/i18n/t";
import { cn } from "@/shared/lib/cn";
import { requestContactScope } from "@/shared/lib/contact-scope";
import { MOTION_EASE, prefersReducedMotion } from "@/shared/lib/motion";
import { Reveal } from "@/shared/components/motion/reveal";
import { ArrowLink } from "@/shared/components/ui/arrow-link";
import { SectionHeader } from "@/shared/components/ui/section-header";
import { ServiceTimeline } from "./service-timeline";

export function Services({
	dict,
	locale,
}: {
	dict: Dictionary["services"];
	locale: Locale;
}) {
	const [active, setActive] = useState(0);
	const reduced = useReducedMotion();
	const activeService = services[active];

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

		target.scrollIntoView({
			behavior: prefersReducedMotion() ? "auto" : "smooth",
		});
	};

	return (
		<section
			id="services"
			className="border-rule border-t py-[var(--spacing-section)]"
		>
			<div className="grid-page">
				<SectionHeader index={dict.index} title={dict.title} lead={dict.lead} />
			</div>

			<Reveal
				tall
				className="grid-page mt-12 items-start gap-y-4 md:mt-16 lg:items-stretch"
			>
				<div className="border-rule bg-surface-inset col-span-12 flex flex-col justify-between gap-8 rounded-2xl border p-6 sm:p-8 lg:col-span-5 lg:p-10">
					<div className="flex flex-col gap-1.5">
					{services.map((service, index) => {
						const selected = index === active;
						const mobilePanelId = `service-panel-${service.code}-mobile`;
						const desktopPanelId = `service-panel-${service.code}-desktop`;

						return (
							<div key={service.code} className="flex flex-col">
								<button
									id={`service-button-${service.code}`}
									type="button"
									aria-expanded={selected}
									aria-controls={`${mobilePanelId} ${desktopPanelId}`}
									onClick={() => setActive(index)}
									className={cn(
										"group grid w-full cursor-pointer grid-cols-[2.25rem_1fr_auto] items-center gap-3.5 rounded-xl border px-4 py-4 text-left transition-[background-color,border-color,color] duration-250 ease-(--ease-motion) lg:py-4.5",
										selected
											? "bg-surface-raised border-rule-strong text-text shadow-xs"
											: "border-transparent text-text-secondary hover:bg-surface/75 hover:text-text",
									)}
								>
									<span
										className={cn(
											"u-meta tabular-nums transition-colors duration-250",
											selected ? "text-accent" : "text-text-dim",
										)}
									>
										{service.code}
									</span>
									<span className="min-w-0">
										<span
											className={cn(
												"text-h3 u-wide block transition-colors duration-250",
												selected
													? "text-text"
													: "text-text-secondary group-hover:text-text",
											)}
										>
											{t(service.title, locale)}
										</span>
									</span>
									<ArrowRight
										aria-hidden
										size={16}
										strokeWidth={1.75}
										className={cn(
											"hidden shrink-0 transition-[transform,opacity,color] duration-250 ease-(--ease-motion) lg:block",
											selected
												? "text-accent translate-x-0 opacity-100"
												: "text-text-dim -translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100",
										)}
									/>
									<ChevronDown
										aria-hidden
										size={16}
										strokeWidth={1.75}
										className={cn(
											"shrink-0 transition-transform duration-300 ease-(--ease-motion) lg:hidden",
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
										"grid overflow-hidden transition-[grid-template-rows] duration-300 ease-(--ease-motion) motion-reduce:transition-none lg:hidden",
										selected ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
									)}
								>
									<div className="min-h-0 overflow-hidden">
										<div className="border-rule bg-surface mt-1.5 rounded-xl border px-5 py-6 sm:px-7">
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

					<div className="border-rule border-t pt-6">
						<p className="u-label text-accent">{dict.unsureTitle}</p>
						<p className="text-body text-text-secondary mt-2.5 text-[0.9375rem] leading-relaxed">
							{dict.unsureBody}
						</p>
						<ArrowLink
							href="#contact"
							tone="outline"
							direction="down"
							className="u-meta mt-5"
						>
							{dict.unsureCta}
						</ArrowLink>
					</div>
				</div>

				<div className="surface-sheen border-rule bg-surface-inset relative col-span-12 hidden overflow-hidden rounded-2xl border lg:col-span-7 lg:grid lg:min-h-[36rem]">
					{services.map((service) => (
						<div
							key={`sizer-${service.code}`}
							aria-hidden="true"
							inert
							className="pointer-events-none invisible col-start-1 row-start-1 flex flex-col justify-between p-6 select-none sm:p-8 lg:p-10"
						>
							<ServiceDetails
								service={service}
								dict={dict}
								locale={locale}
								isSizer
							/>
						</div>
					))}
					<AnimatePresence mode="wait" initial={false}>
						<m.article
							key={activeService.code}
							id={`service-panel-${activeService.code}-desktop`}
							aria-labelledby={`service-button-${activeService.code}`}
							initial={reduced ? false : { opacity: 0, y: 8 }}
							animate={{ opacity: 1, y: 0 }}
							exit={reduced ? undefined : { opacity: 0 }}
							transition={{ duration: 0.25, ease: MOTION_EASE }}
							className="col-start-1 row-start-1 flex flex-col justify-between p-6 sm:p-8 lg:p-10"
						>
							<ServiceDetails
								service={activeService}
								dict={dict}
								locale={locale}
								onQuote={handleQuote}
							/>
						</m.article>
					</AnimatePresence>
				</div>
			</Reveal>

			<div className="services-fit grid-page mt-10 md:mt-14">
				<div className="border-rule bg-surface-inset col-span-12 grid grid-cols-12 gap-x-[var(--spacing-gutter)] gap-y-6 rounded-2xl border p-6 sm:p-8 lg:p-10">
					<Reveal className="col-span-12 lg:col-span-3 lg:pt-1">
						<p className="u-label text-accent">{dict.fitTitle}</p>
					</Reveal>
					<ul className="border-rule col-span-12 grid gap-6 border-t pt-6 md:grid-cols-3 md:gap-8 lg:col-span-9 lg:border-t-0 lg:pt-0">
						{dict.fit.map((item, index) => (
							<Reveal
								key={item}
								as="li"
								stepIndex={index}
								className="border-rule flex flex-col gap-3 border-b pb-5 last:border-b-0 last:pb-0 md:border-r md:border-b-0 md:pr-6 md:pb-0 md:last:border-r-0 md:last:pr-0"
							>
								<span className="u-meta text-accent">
									{String(index + 1).padStart(2, "0")}
								</span>
								<p className="text-body text-text-secondary max-w-[34ch]">
									{item}
								</p>
							</Reveal>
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
	isSizer = false,
}: {
	service: (typeof services)[number];
	dict: Dictionary["services"];
	locale: Locale;
	onQuote?: (
		event: React.MouseEvent<HTMLAnchorElement>,
		scopeIndex: number,
	) => void;
	isSizer?: boolean;
}) {
	const Heading = isSizer ? "p" : "h3";
	const ctaClasses =
		"group/arrow-link u-meta bg-accent-fill !text-on-accent hover:bg-accent-fill/90 hover:!text-on-accent focus-visible:!outline-text inline-flex min-h-11 w-full max-w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-center whitespace-normal transition-[scale,transform,background-color,color] duration-250 ease-(--ease-motion) hover:scale-[1.01] active:scale-[0.99] sm:w-auto sm:whitespace-nowrap";

	return (
		<>
			<div className="relative z-10">
				<div className="flex items-start justify-between gap-6">
					<p className="u-label text-accent">
						{dict.modeLabel} / {service.code}
					</p>
					<span
						aria-hidden
						className="u-wide text-[clamp(3rem,6vw,5.25rem)] leading-[0.8] text-transparent [-webkit-text-stroke:1px_var(--color-accent-fill)]"
					>
						{service.code}
					</span>
				</div>

				<Heading className="text-h2 u-wide mt-8 max-w-[18ch]">
					{t(service.title, locale)}
				</Heading>
				<p className="text-lead text-text-secondary mt-5 max-w-[44ch]">
					{t(service.pitch, locale)}
				</p>
			</div>

			<div className="relative z-10 mt-10">
				<ul className="border-rule divide-rule divide-y border-y list-disc pl-6">
					{t(service.deliverables, locale).map((item) => (
						<li
							key={item}
							className="text-body text-text-secondary marker:text-accent py-3"
						>
							{item}
						</li>
					))}
				</ul>

				<ServiceTimeline
					timeline={service.timeline}
					label={dict.timelineLabel}
					weekPrefix={dict.weekPrefix}
					locale={locale}
					isSizer={isSizer}
				/>
			</div>

			<div className="relative z-10 mt-10">
				{isSizer ? (
					<span className={ctaClasses}>
						<span>{dict.cta}</span>
						<ArrowDown aria-hidden size={16} strokeWidth={1.75} className="shrink-0" />
					</span>
				) : (
					<a
						href="#contact"
						onClick={(event) => onQuote?.(event, service.scopeIndex)}
						data-analytics-event="contact_cta_click"
						data-analytics-source={`service-${service.code}`}
						className={ctaClasses}
					>
						<span>{dict.cta}</span>
						<ArrowDown
							aria-hidden
							size={16}
							strokeWidth={1.75}
							className="inline-block shrink-0 transition-transform duration-250 ease-(--ease-motion) group-hover/arrow-link:translate-y-1 group-focus-visible/arrow-link:translate-y-1"
						/>
					</a>
				)}
			</div>
		</>
	);
}
