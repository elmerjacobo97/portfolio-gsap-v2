"use client";

import { useRef, useState, type RefObject } from "react";
import { ArrowDown } from "lucide-react";

import { ArrowLink } from "@/shared/components/ui/arrow-link";
import { Pill } from "@/shared/components/ui/pill";
import { Rule } from "@/shared/components/ui/rule";
import type { Dictionary } from "@/shared/i18n/dictionary";
import { gsap, SplitText, useGSAP } from "@/shared/lib/gsap";
import { introDone } from "@/shared/lib/intro";
import { OK } from "@/shared/lib/motion";
import { whatsappUrl } from "@/shared/lib/whatsapp";

export function Hero({
	dict,
	whatsappPrefill,
}: {
	dict: Dictionary["hero"];
	whatsappPrefill: string;
}) {
	const rootRef = useRef<HTMLElement>(null);

	useGSAP(
		() => {
			const mm = gsap.matchMedia();

			// Reduced-motion visitors get nothing in this branch at all — the
			// server-rendered lines stay exactly as painted, fully visible.
			mm.add(OK, () => {
				const root = rootRef.current;
				if (!root) return;

				const entrance = gsap.timeline({ paused: true });

				entrance
					.from(
						".hero-rule",
						{
							scaleX: 0,
							transformOrigin: "left center",
							duration: 1.2,
							ease: "expo.out",
						},
						0.15,
					)
					.from(
						".hero-meta > *, .hero-copy > *",
						{
							autoAlpha: 0,
							y: 14,
							stagger: 0.06,
							duration: 0.6,
							ease: "power2.out",
						},
						0.5,
					)
					.from(
						".hero-artifact",
						{
							clipPath: "inset(100% 0% 0% 0%)",
							duration: 0.9,
							ease: "expo.out",
						},
						0.58,
					)
					.from(
						".hero-artifact-step",
						{
							xPercent: -18,
							autoAlpha: 0,
							stagger: 0.07,
							duration: 0.5,
							ease: "power3.out",
						},
						0.72,
					);

				// The split is created only once the preloader is gone. Creating it
				// earlier would run the onSplit tween behind the intro overlay, and
				// the headline would already be settled by the time it lifts.
				let split: SplitText | undefined;
				let cancelled = false;
				let hasRevealed = false;
				introDone.then(() => {
					if (cancelled) return;

					// autoSplit re-splits (and re-runs onSplit) when Sora finishes
					// loading or the line width changes — the documented fix for
					// SplitText measuring against a fallback font.
					split = SplitText.create(
						rootRef.current?.querySelectorAll(".hero-line") ?? [],
						{
							type: "chars,words,lines",
							mask: "lines",
							charsClass: "hero-char",
							autoSplit: true,
							// NOT 'auto': that puts `aria-label` on the split <span>, and a
							// span has no implicit role, so aria-label is prohibited there
							// (axe: aria-prohibited-attr). The markup carries an sr-only copy
							// of the name instead, with the animated lines aria-hidden.
							aria: "none",
							onSplit(self) {
								self.chars.forEach((character) => {
									character.setAttribute(
										"data-char",
										character.textContent ?? "",
									);
								});
								gsap.set(self.chars, {
									transformPerspective: 900,
									transformOrigin: "50% 50%",
									backfaceVisibility: "hidden",
								});

								if (hasRevealed) {
									gsap.set(self.chars, {
										y: 0,
										yPercent: 0,
										rotationX: 0,
										opacity: 1,
										color: "var(--color-text)",
									});
									return;
								}

								hasRevealed = true;
								const reveal = gsap
									.timeline()
									.from(self.chars, {
										yPercent: (index) => (index % 2 === 0 ? 115 : -115),
										rotationX: (index) => (index % 2 === 0 ? -90 : 90),
										opacity: 0,
										duration: 1.15,
										stagger: { each: 0.028, from: "start" },
										ease: "power4.out",
									})
									.to(
										self.chars,
										{
											color: "var(--color-accent)",
											duration: 0.12,
											stagger: { each: 0.025, from: "start" },
										},
										"-=0.34",
									)
									.to(
										self.chars,
										{
											color: "var(--color-text)",
											duration: 0.24,
											stagger: { each: 0.025, from: "start" },
										},
										"<0.1",
									);
								return reveal;
							},
						},
					);

					entrance.play();
				});

				gsap.to(".pill-dot", {
					scale: 2.2,
					opacity: 0,
					repeat: 2,
					duration: 1.6,
					ease: "power1.out",
				});

				gsap.to(".hero-inner", {
					yPercent: -18,
					autoAlpha: 0.2,
					ease: "none",
					scrollTrigger: {
						trigger: rootRef.current,
						start: "top top",
						end: "bottom top",
						scrub: true,
					},
				});

				return () => {
					cancelled = true;
					gsap.killTweensOf(root.querySelectorAll(".hero-char"));
					split?.revert();
				};
			});

			return () => mm.revert();
		},
		{ scope: rootRef, dependencies: [] },
	);

	return (
		<HeroView dict={dict} whatsappPrefill={whatsappPrefill} rootRef={rootRef} />
	);
}

function HeroView({
	dict,
	whatsappPrefill,
	rootRef,
}: {
	dict: Dictionary["hero"];
	whatsappPrefill: string;
	rootRef: RefObject<HTMLElement | null>;
}) {
	const [activeStep, setActiveStep] = useState(0);

	return (
		<section
			ref={rootRef}
			data-hero
			className="relative flex min-h-svh flex-col justify-between pt-28 pb-8"
		>
			<div className="hero-inner grid-page flex-1 content-center">
				{/*
				 * Full 12 columns: `whitespace-nowrap` below means the longest line
				 * cannot reflow, and SplitText's line mask clips anything that
				 * overflows its box. Narrower here and the headline loses letters.
				 */}
				<div className="col-span-12 lg:col-start-1 lg:row-start-1">
					<h1 className="hero-name text-mega u-wide text-text">
						{/* The only copy assistive tech reads: the split version below is
                broken into per-character elements, which screen readers would
                otherwise spell out letter by letter. */}
						<span className="sr-only">
							{dict.lineOne} {dict.lineTwo}
						</span>
						{/*
						 * Each line is its own block so SplitText can mask per line.
						 * `whitespace-nowrap` is load-bearing: splitting into chars wraps
						 * every character in its own element, and without it the browser
						 * happily breaks a line mid-word (JACOBO → JAC / OBO).
						 */}
						<span aria-hidden className="hero-line block whitespace-nowrap">
							{dict.lineOne}
						</span>
						<span aria-hidden className="hero-line block whitespace-nowrap">
							{dict.lineTwo}
						</span>
					</h1>
				</div>

				<div className="hero-meta order-2 col-span-12 mt-10 lg:order-none lg:col-span-3 lg:col-start-10 lg:row-start-1 lg:mt-0 lg:self-end lg:text-right">
					<p className="u-label text-accent mb-4">{dict.role}</p>
					<ul className="u-meta text-text-dim space-y-1.5">
						{dict.meta.map((item) => (
							<li key={item}>{item}</li>
						))}
					</ul>
				</div>

				<div className="hero-copy order-1 col-span-12 mt-10 lg:order-none lg:col-span-6 lg:row-start-2 lg:mt-10">
					<p className="text-lead text-text-secondary max-w-[24ch]">
						{dict.statement}
					</p>
					<p className="text-body text-text-secondary mt-5 max-w-[44ch]">
						{dict.supporting}
					</p>
					<div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
						<ArrowLink
							href={whatsappUrl(whatsappPrefill)}
							external
							tone="action"
							analyticsEvent="contact_cta_click"
							analyticsSource="hero"
						>
							{dict.whatsappCta}
						</ArrowLink>
						<ArrowLink href="#projects" direction="down">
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
				</div>

				<div className="hero-artifact border-rule bg-surface-inset order-3 col-span-12 mt-10 border lg:order-none lg:col-span-6 lg:col-start-7 lg:row-start-2 lg:mt-10 lg:self-start">
					<div className="border-rule flex items-center justify-between border-b px-4 py-3">
						<span className="u-label text-accent">{dict.artifactLabel}</span>
						<span className="u-label text-text-muted tabular-nums">
							{dict.artifactKind} · {String(activeStep + 1).padStart(2, "0")}/
							{String(dict.artifactSteps.length).padStart(2, "0")}
						</span>
					</div>
					<ol className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
						{dict.artifactSteps.map((step, index) => {
							const selected = activeStep === index;
							return (
								<li
									key={step}
									className="hero-artifact-step border-rule border-r border-b last:border-r-0 md:border-b-0 lg:border-b lg:even:border-r-0 lg:nth-[n+3]:border-b-0 xl:border-b-0 xl:even:border-r xl:last:border-r-0"
								>
									<button
										type="button"
										aria-pressed={selected}
										onMouseEnter={() => setActiveStep(index)}
										onFocus={() => setActiveStep(index)}
										onClick={() => setActiveStep(index)}
										className={`flex h-full w-full cursor-pointer flex-col p-3 text-left transition-colors duration-200 ${
											selected
												? "bg-surface-raised text-text"
												: "text-text-secondary hover:bg-surface/60"
										}`}
									>
										<span className="flex w-full items-center justify-between gap-2">
											<span
												className={`u-label transition-colors duration-200 ${
													selected ? "text-accent" : "text-outline"
												}`}
											>
												{String(index + 1).padStart(2, "0")}
											</span>
											<span
												aria-hidden
												className={`block size-2 shrink-0 rounded-full border transition-colors duration-200 ${
													selected
														? "bg-accent-fill border-on-accent"
														: "border-rule-strong bg-transparent"
												}`}
											/>
										</span>
										<span className="u-meta mt-8">{step}</span>
									</button>
								</li>
							);
						})}
					</ol>
					<p
						aria-live="polite"
						className="border-rule flex min-h-14 items-center gap-3 border-t px-4 py-3 sm:min-h-12"
					>
						<span className="u-label text-accent shrink-0 tabular-nums">
							{String(activeStep + 1).padStart(2, "0")}
						</span>
						<span className="text-body text-text-secondary text-[0.875rem] leading-snug">
							{dict.artifactDeliverables[activeStep] ?? dict.artifactStatus}
						</span>
					</p>
				</div>
			</div>

			<div className="grid-page">
				<Rule className="hero-rule col-span-12 mb-6" />
				<div className="col-span-12 flex items-center justify-between gap-6">
					<Pill>{dict.available}</Pill>
					<dl className="hidden items-baseline gap-8 lg:flex">
						{dict.trust.map((item) => (
							<div key={item.label} className="flex items-baseline gap-2 whitespace-nowrap">
								<dd className="u-wide text-text order-first">{item.value}</dd>
								<dt className="u-meta text-text-dim">{item.label}</dt>
							</div>
						))}
					</dl>
					<span className="u-label flex items-center gap-2">
						{dict.scroll}
						<ArrowDown
							aria-hidden
							size={14}
							strokeWidth={1.5}
							strokeLinecap="square"
							strokeLinejoin="miter"
						/>
					</span>
				</div>
			</div>
		</section>
	);
}
