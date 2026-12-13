import Image from "next/image";

import type { Dictionary } from "@/shared/i18n/dictionary";
import { Counter } from "@/shared/components/motion/counter";
import { MediaReveal, Reveal } from "@/shared/components/motion/reveal";
import { SectionHeader } from "@/shared/components/ui/section-header";

export function About({
	dict,
	children,
}: {
	dict: Dictionary["about"];
	children?: React.ReactNode;
}) {
	return (
		<section
			id="about"
			className="border-rule border-t py-[var(--spacing-section)]"
		>
			<div className="grid-page">
				<SectionHeader index={dict.index} title={dict.title} />

				<MediaReveal className="bg-surface border-rule @container relative col-span-12 mt-16 aspect-4/5 overflow-hidden rounded-2xl border sm:col-span-8 sm:col-start-3 lg:col-span-5 lg:col-start-1">
					<Image
						src="/images/profile/elmer-jacobo-portrait.webp"
						alt={dict.portraitAlt}
						fill
						sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 42vw"
						className="object-cover"
					/>
					<div
						aria-hidden
						className="media-scrim pointer-events-none absolute inset-0"
					/>
				</MediaReveal>

				<Reveal className="col-span-12 mt-12 lg:col-span-6 lg:col-start-7 lg:mt-16">
					<div className="space-y-6">
						{dict.bio.map((para) => (
							<p key={para} className="text-lead text-text-secondary">
								{para}
							</p>
						))}
					</div>

					{/* gap-x-10 and min-w-0: at three equal columns inside a six-column
              band, "100%" at text-h1 all but touched the next cell and pushed
              its own label into the page gutter. */}
					<dl className="border-rule mt-14 grid border-t sm:grid-cols-3 sm:gap-x-10 sm:gap-y-8 sm:pt-10">
						{dict.stats.map((stat) => (
							<div
								key={stat.label}
								className="border-rule grid min-w-0 grid-cols-[6rem_1fr] items-baseline border-b py-5 sm:block sm:border-b-0 sm:py-0"
							>
								<dt className="u-label col-start-2 row-start-1 sm:mt-3 sm:block">
									{stat.label}
								</dt>
								<dd className="col-start-1 row-start-1">
									<Counter
										value={stat.value}
										className="text-h2 u-wide text-accent block"
									/>
								</dd>
							</div>
						))}
					</dl>

					{children}
				</Reveal>
			</div>
		</section>
	);
}
