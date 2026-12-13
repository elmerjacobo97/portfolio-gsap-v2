import { processSteps } from "../data/process";
import type { Dictionary } from "@/shared/i18n/dictionary";
import type { Locale } from "@/shared/i18n/config";
import { t } from "@/shared/i18n/t";
import { Reveal } from "@/shared/components/motion/reveal";
import { Numeral } from "@/shared/components/ui/numeral";
import { SectionHeader } from "@/shared/components/ui/section-header";

export function Process({
	dict,
	locale,
}: {
	dict: Dictionary["process"];
	locale: Locale;
}) {
	return (
		<section
			id="process"
			data-process
			className="border-rule border-t py-[var(--spacing-section)]"
		>
			<div className="grid-page">
				<SectionHeader index={dict.index} title={dict.title} lead={dict.lead} />
			</div>

			<div className="grid-page mt-16 md:mt-20">
				<div className="col-span-12 grid gap-6 md:grid-cols-2 lg:gap-8">
					{processSteps.map((step, index) => (
						<Reveal
							key={step.code}
							as="article"
							stepIndex={index}
							className="border-rule bg-surface-inset hover:border-rule-strong flex flex-col justify-between rounded-2xl border p-6 transition-colors duration-250 sm:p-8 lg:p-10"
						>
							<div className="flex items-start justify-between gap-4">
								<Numeral className="!text-[clamp(2.75rem,5vw,4.75rem)] leading-none text-transparent [-webkit-text-stroke:1px_var(--color-accent-fill)]">
									{step.code}
								</Numeral>
								<p className="u-meta text-text-dim tabular-nums">
									<span className="text-accent">{step.code}</span>
									{` / ${String(processSteps.length).padStart(2, "0")}`}
								</p>
							</div>

							<div className="mt-10">
								<h3 className="text-h2 u-wide">{t(step.title, locale)}</h3>
								<p className="text-body text-text-secondary mt-4 max-w-[46ch]">
									{t(step.body, locale)}
								</p>
							</div>
						</Reveal>
					))}
				</div>
			</div>
		</section>
	);
}
