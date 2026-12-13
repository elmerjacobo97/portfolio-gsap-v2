import { Reveal } from "@/shared/components/motion/reveal";

export function SectionHeader({
	index,
	title,
	lead,
}: {
	index: string;
	title: string;
	lead?: string;
}) {
	return (
		<Reveal
			as="header"
			className="section-header col-span-12 grid grid-cols-12 gap-x-[var(--spacing-gutter)]"
		>
			<p className="u-label text-accent col-span-12 mb-4">{index}</p>
			<h2 className="text-h1 u-wide col-span-12 lg:col-span-6">{title}</h2>

			{lead ? (
				<p className="text-lead text-text-secondary col-span-12 mt-6 max-w-[46ch] lg:col-span-5 lg:col-start-8 lg:mt-0 lg:self-end">
					{lead}
				</p>
			) : null}
		</Reveal>
	);
}
