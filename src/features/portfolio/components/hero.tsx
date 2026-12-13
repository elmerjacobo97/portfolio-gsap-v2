"use client";

import { useState } from "react";
import { ArrowDown } from "lucide-react";
import { m, useReducedMotion } from "framer-motion";

import { Reveal } from "@/shared/components/motion/reveal";
import { ArrowLink } from "@/shared/components/ui/arrow-link";
import { Pill } from "@/shared/components/ui/pill";
import { Rule } from "@/shared/components/ui/rule";
import type { Dictionary } from "@/shared/i18n/dictionary";
import { whatsappUrl } from "@/shared/lib/whatsapp";

export function Hero({
	dict,
	whatsappPrefill,
}: {
	dict: Dictionary["hero"];
	whatsappPrefill: string;
}) {
	const [activeStep, setActiveStep] = useState(0);
	const reduceMotion = useReducedMotion();

	return (
		<section
			data-hero
			className="hero-ambient relative flex min-h-svh flex-col justify-between gap-8 pt-28 pb-8 lg:gap-0"
		>
			<div className="hero-inner grid-page flex-1 content-center">
				<Reveal
					variant="hero"
					className="col-span-12 lg:col-start-1 lg:row-start-1"
				>
					<h1 className="hero-name text-mega u-wide text-text">
						<span className="block whitespace-nowrap">{dict.lineOne}</span>
						<span className="block whitespace-nowrap">{dict.lineTwo}</span>
					</h1>
				</Reveal>

				<Reveal
					variant="hero"
					className="hero-meta order-2 col-span-12 mt-10 lg:order-none lg:col-span-3 lg:col-start-10 lg:row-start-1 lg:mt-0 lg:self-end lg:text-right"
				>
					<p className="u-label text-accent mb-4">{dict.role}</p>
					<ul className="u-meta text-text-dim space-y-1.5">
						{dict.meta.map((item) => (
							<li key={item}>{item}</li>
						))}
					</ul>
				</Reveal>

				<Reveal
					variant="hero"
					className="hero-copy order-1 col-span-12 mt-10 lg:order-none lg:col-span-6 lg:row-start-2 lg:mt-10"
				>
					<p className="text-lead text-text-secondary max-w-[24ch]">
						{dict.statement}
					</p>
					<p className="text-body text-text-secondary mt-5 max-w-[44ch]">
						{dict.supporting}
					</p>
					<div className="mt-8 flex flex-wrap items-center gap-3">
						<ArrowLink
							href={whatsappUrl(whatsappPrefill)}
							external
							tone="action"
							analyticsEvent="contact_cta_click"
							analyticsSource="hero"
						>
							{dict.whatsappCta}
						</ArrowLink>
						<ArrowLink href="#projects" tone="outline" direction="down">
							{dict.projectsCta}
						</ArrowLink>
					</div>
					<dl className="border-rule mt-8 grid grid-cols-3 gap-x-3 border-t pt-4 lg:hidden">
						{dict.trust.map((item) => (
							<div key={item.label} className="flex min-w-0 flex-col gap-1">
								<dt className="u-label text-text-dim">{item.label}</dt>
								<dd className="u-wide text-text order-first text-lg sm:text-xl">
									{item.value}
								</dd>
							</div>
						))}
					</dl>
				</Reveal>

				<Reveal
					variant="hero"
					className="hero-artifact border-rule bg-surface-inset order-3 col-span-12 mt-10 overflow-hidden rounded-2xl border lg:order-none lg:col-span-6 lg:col-start-7 lg:row-start-2 lg:mt-10 lg:self-start"
				>
					<div className="border-rule flex items-center justify-between border-b px-5 py-3.5">
						<span className="u-label text-accent">{dict.artifactLabel}</span>
						<span className="u-label text-text-muted tabular-nums">
							{dict.artifactKind} · {String(activeStep + 1).padStart(2, "0")}/
							{String(dict.artifactSteps.length).padStart(2, "0")}
						</span>
					</div>
					<ol className="grid grid-cols-2 gap-2.5 p-2.5 md:grid-cols-4 lg:grid-cols-2">
						{dict.artifactSteps.map((step, index) => {
							const selected = activeStep === index;
							return (
								<li key={step} className="hero-artifact-step min-w-0">
									<button
										type="button"
										aria-pressed={selected}
										onMouseEnter={() => setActiveStep(index)}
										onFocus={() => setActiveStep(index)}
										onClick={() => setActiveStep(index)}
										className={`flex h-full w-full min-w-0 cursor-pointer flex-col rounded-xl border p-3.5 text-left transition-[background-color,border-color,color] duration-250 ease-(--ease-motion) ${
											selected
												? "bg-surface-raised border-rule-strong text-text"
												: "border-transparent text-text-secondary hover:bg-surface/70 hover:border-rule"
										}`}
									>
										<span className="flex w-full items-center justify-between gap-2">
											<span
												className={`u-label transition-colors duration-250 ${
													selected ? "text-accent" : "text-outline"
												}`}
											>
												{String(index + 1).padStart(2, "0")}
											</span>
											<span
												aria-hidden
												className={`block size-2 shrink-0 rounded-full border transition-colors duration-250 ${
													selected
														? "bg-accent-fill border-on-accent"
														: "border-rule-strong bg-transparent"
												}`}
											/>
										</span>
										<span className="u-meta mt-6 break-words">{step}</span>
									</button>
								</li>
							);
						})}
					</ol>
					<p
						aria-live="polite"
						className="border-rule flex min-h-14 items-center gap-3 border-t px-5 py-3.5 sm:min-h-12"
					>
						<span className="u-label text-accent shrink-0 tabular-nums">
							{String(activeStep + 1).padStart(2, "0")}
						</span>
						<span className="text-body text-text-secondary text-[0.875rem] leading-snug">
							{dict.artifactDeliverables[activeStep] ?? dict.artifactStatus}
						</span>
					</p>
				</Reveal>
			</div>

			<div className="grid-page">
				<Rule className="col-span-12 mb-6 max-lg:hidden" />
				<Reveal
					variant="hero"
					className="col-span-12 flex items-center justify-between gap-6"
				>
					<Pill>{dict.available}</Pill>
					<dl className="hidden items-baseline gap-8 lg:flex">
						{dict.trust.map((item) => (
							<div
								key={item.label}
								className="flex items-baseline gap-2 whitespace-nowrap"
							>
								<dd className="u-wide text-text order-first">{item.value}</dd>
								<dt className="u-meta text-text-dim">{item.label}</dt>
							</div>
						))}
					</dl>
					<span className="u-label flex items-center gap-2">
						{dict.scroll}
						<m.span
							aria-hidden
							animate={reduceMotion ? undefined : { y: [0, 4, 0] }}
							transition={{
								duration: 1.6,
								times: [0, 0.5, 1],
								repeat: Infinity,
								repeatDelay: 1.2,
								ease: "easeInOut",
							}}
							className="inline-flex"
						>
							<ArrowDown aria-hidden size={14} strokeWidth={1.75} />
						</m.span>
					</span>
				</Reveal>
			</div>
		</section>
	);
}
