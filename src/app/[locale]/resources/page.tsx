import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getDictionary } from "@/shared/i18n/get-dictionary";
import { hasLocale, localeTag } from "@/shared/i18n/config";
import { resources } from "@/features/portfolio/data/resources";
import { ResourcesGrid } from "@/features/portfolio/components/resources-grid";
import { ResourceSearch } from "@/features/portfolio/components/resource-search";
import { buildAlternates } from "@/shared/lib/seo";
import { site } from "@/shared/lib/site";
import { SectionHeader } from "@/shared/components/ui/section-header";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	if (!hasLocale(locale)) return {};

	const dict = await getDictionary(locale);

	return {
		title: dict.resources.title,
		description: dict.resources.lead,
		alternates: buildAlternates(locale, "/resources"),
		openGraph: {
			type: "website",
			url: `/${locale}/resources`,
			locale: localeTag[locale].replace("-", "_"),
			siteName: site.shortName,
			title: dict.resources.title,
			description: dict.resources.lead,
			images: [
				{
					url: `/${locale}/resources/opengraph-image`,
					width: 1200,
					height: 630,
					alt: dict.resources.ogAlt,
				},
			],
		},
		twitter: {
			card: "summary_large_image",
			title: dict.resources.title,
			description: dict.resources.lead,
			images: [
				{ url: `/${locale}/resources/opengraph-image`, alt: dict.resources.ogAlt },
			],
		},
	};
}

export default async function ResourcesIndex({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	if (!hasLocale(locale)) notFound();

	const dict = await getDictionary(locale);

	return (
		<main id="main" className="pt-32 pb-[var(--spacing-section)] md:pt-44">
			<h1 className="sr-only">{dict.resources.title}</h1>

			<div className="grid-page">
				<SectionHeader
					index={dict.resources.index}
					title={dict.resources.title}
					lead={dict.resources.lead}
				/>
			</div>

			<div className="grid-page mt-16 md:mt-20">
				<div className="col-span-12 lg:col-span-10 lg:col-start-2">
					<ResourceSearch
						label={dict.resources.searchLabel}
						placeholder={dict.resources.searchPlaceholder}
						clearLabel={dict.resources.clearSearch}
						noResults={dict.resources.noResults}
						allKindsLabel={dict.resources.allKindsLabel}
						kindLabels={dict.resources.kindLabels}
					>
						<ResourcesGrid
							resources={resources}
							locale={locale}
							dict={dict.resources}
							layout="grid"
						/>
					</ResourceSearch>
				</div>
			</div>
		</main>
	);
}
