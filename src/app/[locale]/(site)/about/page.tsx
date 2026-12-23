import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getDictionary } from "@/shared/i18n/get-dictionary";
import { hasLocale, localeTag } from "@/shared/i18n/config";
import { Story } from "@/features/portfolio/components/story";
import {
	DesktopTableOfContents,
	MobileTableOfContents,
	type PageHeading,
} from "@/shared/components/layout/table-of-contents";
import { ArrowLink } from "@/shared/components/ui/arrow-link";
import { PageHeader } from "@/shared/components/ui/page-header";
import { buildAlternates } from "@/shared/lib/seo";
import { site } from "@/shared/lib/site";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	if (!hasLocale(locale)) return {};

	const dict = await getDictionary(locale);

	return {
		title: dict.story.title,
		description: dict.story.lead,
		alternates: buildAlternates(locale, "/about"),
		openGraph: {
			type: "website",
			url: `/${locale}/about`,
			locale: localeTag[locale].replace("-", "_"),
			siteName: site.shortName,
			title: dict.story.title,
			description: dict.story.lead,
		},
		twitter: {
			card: "summary_large_image",
			title: dict.story.title,
			description: dict.story.lead,
		},
	};
}

export default async function AboutPage({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	if (!hasLocale(locale)) notFound();

	const dict = await getDictionary(locale);

	const headings: PageHeading[] = dict.story.sections.map(({ id, title }) => ({
		id,
		text: title,
		level: 2,
	}));

	return (
		<main id="main" className="pt-16 pb-[var(--spacing-section)] lg:pt-44">
			<MobileTableOfContents title={dict.nav.tocTitle} headings={headings} />

			<article className="grid-page pt-10 md:pt-14 lg:pt-0">
				<div className="reading-column col-span-12 lg:col-span-8 lg:col-start-1 xl:col-span-7 xl:col-start-2">
					<PageHeader
						backHref={`/${locale}#about`}
						backLabel={dict.story.back}
						title={dict.story.title}
						lead={dict.story.lead}
					/>

					<Story sections={dict.story.sections} locale={locale} />

					<aside className="border-rule bg-surface-raised mt-12 rounded-2xl border p-6 sm:p-8 lg:p-10">
						<h2 className="text-h2 u-wide">{dict.story.nextTitle}</h2>
						<p className="text-body text-text-secondary mt-4 max-w-[58ch]">
							{dict.story.nextBody}
						</p>
						<div className="mt-8 flex flex-wrap gap-3">
							<ArrowLink
								href={`/${locale}/resources`}
								tone="action"
								className="u-meta"
							>
								{dict.story.resourcesCta}
							</ArrowLink>
							<ArrowLink
								href={`/${locale}/blog`}
								tone="outline"
								className="u-meta"
							>
								{dict.story.blogCta}
							</ArrowLink>
						</div>
					</aside>
				</div>

				<DesktopTableOfContents
					title={dict.nav.tocTitle}
					headings={headings}
				/>
			</article>
		</main>
	);
}
