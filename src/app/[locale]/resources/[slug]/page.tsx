import { ViewTransition } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, Download, FileText } from "lucide-react";

import { hasLocale, locales, localeTag } from "@/shared/i18n/config";
import { getDictionary } from "@/shared/i18n/get-dictionary";
import { t } from "@/shared/i18n/t";
import { buildAlternates } from "@/shared/lib/seo";
import { site } from "@/shared/lib/site";
import { resourceCategory, resources } from "@/features/portfolio/data/resources";
import { getCheatsheetHtml } from "@/features/portfolio/services/cheatsheets";
import { InteractiveCheatsheet } from "@/features/portfolio/components/interactive-cheatsheet";
import { TransitionLink } from "@/shared/components/motion/transition-link";
import { ArrowLink } from "@/shared/components/ui/arrow-link";

type Params = Promise<{ locale: string; slug: string }>;

export function generateStaticParams() {
	return locales.flatMap((locale) =>
		resources.map((resource) => ({ locale, slug: resource.slug })),
	);
}

export async function generateMetadata({
	params,
}: {
	params: Params;
}): Promise<Metadata> {
	const { locale, slug } = await params;
	if (!hasLocale(locale)) return {};

	const resource = resources.find((item) => item.slug === slug);
	if (!resource) return {};

	const title = t(resource.title, locale);
	const description = t(resource.description, locale);

	return {
		title,
		description,
		alternates: buildAlternates(locale, `/resources/${slug}`),
		openGraph: {
			type: "article",
			url: `/${locale}/resources/${slug}`,
			locale: localeTag[locale].replace("-", "_"),
			siteName: site.shortName,
			title,
			description,
			images: [
				{
					url: `/${locale}/resources/opengraph-image`,
					width: 1200,
					height: 630,
					alt: title,
				},
			],
		},
		twitter: {
			card: "summary_large_image",
			title,
			description,
			images: [{ url: `/${locale}/resources/opengraph-image`, alt: title }],
		},
	};
}

export default async function ResourceDetail({ params }: { params: Params }) {
	const { locale: raw, slug } = await params;
	if (!hasLocale(raw)) notFound();
	const locale = raw;

	const resource = resources.find((item) => item.slug === slug);
	if (!resource) notFound();

	const dict = await getDictionary(locale);
	const html = await getCheatsheetHtml(slug, dict.blog.copyCode);
	if (!html) notFound();

	const title = t(resource.title, locale);
	const description = t(resource.description, locale);
	const downloadHref = `/downloads/${resource.file.split("/").pop()}`;

	return (
		<main id="main" className="pt-32 pb-[var(--spacing-section)] md:pt-44">
			<div className="grid-page">
				<div className="col-span-12 lg:col-span-10 lg:col-start-2">
					<TransitionLink
						href={`/${locale}/resources`}
						preferBack
						className="group u-label text-text-dim hover:text-accent hover:bg-surface-inset -ml-3 inline-flex min-h-11 items-center gap-2 rounded-lg px-3 py-2.5 transition-colors duration-200"
					>
						<ArrowLeft
							aria-hidden
							size={14}
							strokeWidth={1.75}
							className="transition-transform duration-200 group-hover:-translate-x-0.5"
						/>
						{dict.resources.backToResources}
					</TransitionLink>

					<header className="border-rule mt-10 border-b pb-8">
						<div className="u-label text-text-dim flex flex-wrap items-center gap-x-3 gap-y-2">
							<span className="text-accent">
								{resourceCategory(resource, locale)}
							</span>
							<span aria-hidden className="text-outline">
								/
							</span>
							<span className="inline-flex items-center gap-1.5">
								<FileText aria-hidden size={13} strokeWidth={1.75} />
								{dict.resources.formatLabel} · {resource.sizeKb} KB ·{" "}
								{resource.pages} {dict.resources.pagesUnit}
							</span>
							{dict.resources.languageBadge ? (
								<>
									<span aria-hidden className="text-outline">
										/
									</span>
									<span className="border-rule-strong bg-surface-inset text-text-secondary rounded-md border px-2 py-0.5">
										{dict.resources.languageBadge}
									</span>
								</>
							) : null}
						</div>

						<ViewTransition
							name={`resource-title-${resource.slug}`}
							share="morph"
							default="none"
						>
							<h1 className="text-h1 u-wide mt-5 w-fit">{title}</h1>
						</ViewTransition>
						<p className="text-lead text-text-secondary mt-4 max-w-[58ch]">
							{description}
						</p>

						{dict.resources.languageNotice ? (
							<p className="u-label text-text-dim mt-4">
								{dict.resources.languageNotice}
							</p>
						) : null}

						<div className="mt-8 flex flex-wrap gap-3">
							<a
								href={downloadHref}
								download
								data-analytics-event="resource_download"
								data-analytics-source={`${resource.slug}-detail`}
								className="u-meta bg-accent-fill !text-on-accent hover:bg-accent-fill/90 inline-flex min-h-11 items-center gap-2 rounded-lg px-4 py-3 transition-[scale,transform,background-color] duration-250 ease-(--ease-motion) hover:scale-[1.01] active:scale-[0.99]"
							>
								<Download aria-hidden size={16} strokeWidth={1.75} />
								{dict.resources.downloadLabel}{" "}
								{dict.resources.formatLabel}
							</a>
							<ArrowLink
								href={resource.file}
								external
								tone="outline"
								analyticsEvent="resource_view"
								analyticsSource={`${resource.slug}-detail`}
								className="u-meta"
							>
								{dict.resources.openLabel} {dict.resources.formatLabel}
							</ArrowLink>
						</div>
					</header>

					<div className="mt-10">
						<InteractiveCheatsheet
							html={html}
							labels={{
								filterLabel: dict.resources.filterLabel,
								filterPlaceholder: dict.resources.filterPlaceholder,
								clearLabel: dict.resources.clearSearch,
								noResults: dict.resources.filterNoResults,
								copyHint: dict.resources.copyHint,
								copied: dict.resources.copiedLabel,
							}}
						/>
					</div>
				</div>
			</div>
		</main>
	);
}
