import { testimonials } from "../data/testimonials";
import type { Dictionary } from "@/shared/i18n/dictionary";
import type { Locale } from "@/shared/i18n/config";
import { t } from "@/shared/i18n/t";
import { Reveal } from "@/shared/components/motion/reveal";
import { SectionHeader } from "@/shared/components/ui/section-header";

export function Testimonials({
	dict,
	locale,
}: {
	dict: Dictionary["testimonials"];
	locale: Locale;
}) {
	if (testimonials.length === 0) return null;

	return (
		<section
			id="testimonials"
			aria-label={dict.title}
			className="border-rule border-t"
		>
			<div className="grid-page pt-[var(--spacing-section)] pb-16 md:pb-20">
				<SectionHeader index={dict.index} title={dict.title} lead={dict.lead} />
			</div>

			<div className="pb-[var(--spacing-section)]">
				{testimonials.map((testimonial) => (
					<Reveal
						key={testimonial.code}
						as="figure"
						className="testimonial-row grid-page relative py-14 md:py-20"
					>
						<span
							aria-hidden
							className="bg-rule absolute inset-x-[var(--spacing-gutter)] top-0 h-px"
						/>

						<span
							aria-hidden
							className="u-wide text-accent absolute top-14 left-[var(--spacing-gutter)] text-[4.5rem] leading-[0.62] opacity-35 md:static md:col-span-2 md:text-[clamp(4.5rem,10vw,10rem)]"
						>
							“
						</span>

						<div className="col-span-12 pl-14 md:col-span-9 md:pl-0 lg:col-span-8 lg:col-start-4">
							<blockquote>
								<p className="font-display text-[clamp(1.7rem,3.8vw,4.5rem)] leading-[1.03] font-semibold tracking-[-0.035em] text-balance">
									{t(testimonial.quote, locale)}
								</p>
							</blockquote>

							<figcaption className="border-rule mt-10 grid gap-4 border-t pt-5 md:grid-cols-[1fr_auto] md:items-end">
								<div>
									<p className="u-meta">{t(testimonial.name, locale)}</p>
									<p className="text-body text-text-secondary mt-2">
										{t(testimonial.role, locale)} ·{" "}
										{t(testimonial.company, locale)}
									</p>
								</div>
								{testimonial.source ? (
									<a
										href={testimonial.source}
										target="_blank"
										rel="noopener noreferrer"
										className="u-label text-accent md:text-right"
									>
										{dict.source}
									</a>
								) : null}
							</figcaption>
						</div>
					</Reveal>
				))}
			</div>
		</section>
	);
}
