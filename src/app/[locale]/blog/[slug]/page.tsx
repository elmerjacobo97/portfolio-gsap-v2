import { ViewTransition } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeShiki from "@shikijs/rehype";
import remarkGfm from "remark-gfm";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { hasLocale, locales, localeTag } from "@/shared/i18n/config";
import { getDictionary } from "@/shared/i18n/get-dictionary";
import { site } from "@/shared/lib/site";
import {
	formatPostDate,
	getPost,
	getPostSlugs,
	getRelatedPosts,
	postExists,
} from "@/features/blog/services/posts";
import {
	extractHeadings,
	rehypeHeadingIds,
} from "@/features/blog/utils/headings";
import { buildAlternates } from "@/shared/lib/seo";
import { TransitionLink } from "@/shared/components/motion/transition-link";
import { ArrowLink } from "@/shared/components/ui/arrow-link";
import { NewsletterSignup } from "@/features/newsletter/components/newsletter-signup";
import { createMdxComponents } from "@/features/blog/components/mdx-components";
import { AuthorBox } from "@/features/blog/components/author-box";
import { PostComments } from "@/features/blog/components/post-comments";
import { ShareButtons } from "@/features/blog/components/share-buttons";
import { PostStatsProvider } from "@/features/blog/components/post-stats-provider";
import { PostViews } from "@/features/blog/components/post-views";
import { Reactions } from "@/features/blog/components/reactions";
import {
	DesktopTableOfContents,
	MobileTableOfContents,
} from "@/features/blog/components/table-of-contents";

type Params = Promise<{ locale: string; slug: string }>;

export async function generateStaticParams() {
	const byLocale = await Promise.all(
		locales.map(async (locale) => ({
			locale,
			slugs: await getPostSlugs(locale),
		})),
	);
	return byLocale.flatMap(({ locale, slugs }) =>
		slugs.map((slug) => ({ locale, slug })),
	);
}

export async function generateMetadata({
	params,
}: {
	params: Params;
}): Promise<Metadata> {
	const { locale, slug } = await params;
	if (!hasLocale(locale)) return {};

	const post = await getPost(locale, slug);
	if (!post) return {};

	// hreflang only for locales where the post actually exists — the slug is
	// shared across locales, but a post may ship in one language first.
	const present = await Promise.all(locales.map((l) => postExists(l, slug)));
	const alternates = {
		...(present.every(Boolean)
			? buildAlternates(locale, `/blog/${slug}`)
			: { canonical: `/${locale}/blog/${slug}` }),
		types: {
			"application/rss+xml": `/${locale}/rss.xml`,
		},
	};

	const ogImage = post.cover
		? [{ url: post.cover, alt: post.coverAlt ?? post.title }]
		: [
				{
					url: `/${locale}/blog/${slug}/opengraph-image`,
					width: 1200,
					height: 630,
					alt: post.title,
				},
			];

	return {
		title: post.title,
		description: post.description,
		alternates,
		openGraph: {
			type: "article",
			url: `/${locale}/blog/${slug}`,
			locale: localeTag[locale].replace("-", "_"),
			title: post.title,
			description: post.description,
			siteName: site.shortName,
			publishedTime: post.date.toISOString(),
			modifiedTime: (post.updated ?? post.date).toISOString(),
			authors: [site.name],
			images: ogImage,
		},
		twitter: {
			card: "summary_large_image",
			title: post.title,
			description: post.description,
			images: ogImage,
		},
	};
}

function serializeJsonLd(value: unknown) {
	return JSON.stringify(value)
		.replace(/</g, "\\u003c")
		.replace(/>/g, "\\u003e")
		.replace(/&/g, "\\u0026");
}

export default async function BlogArticle({ params }: { params: Params }) {
	const { locale: raw, slug } = await params;
	if (!hasLocale(raw)) notFound();
	const locale = raw;

	const post = await getPost(locale, slug);
	if (!post) notFound();

	const [dict, relatedPosts] = await Promise.all([
		getDictionary(locale),
		getRelatedPosts(locale, post, 3),
	]);
	const headings = extractHeadings(post.content);
	const hasToc = headings.length >= 2;
	const mdxComponents = createMdxComponents(locale, {
		copyCode: dict.blog.copyCode,
		copiedCode: dict.blog.copiedCode,
		copyHeadingLink: dict.blog.copyHeadingLink,
	});

	const isoDate = post.date.toISOString();
	const updatedAt =
		post.updated && post.updated.getTime() !== post.date.getTime()
			? post.updated
			: null;
	const articleUrl = new URL(`/${locale}/blog/${slug}`, site.url).toString();
	const tags = post.tags.filter(
		(tag) => tag.toLowerCase() !== post.category?.toLowerCase(),
	);

	const personId = `${site.url}/#person`;
	const jsonLd = serializeJsonLd({
		"@context": "https://schema.org",
		"@type": "BlogPosting",
		headline: post.title,
		description: post.description,
		inLanguage: localeTag[locale],
		image: new URL(
			post.cover ?? `/${locale}/blog/${slug}/opengraph-image`,
			site.url,
		).toString(),
		datePublished: isoDate,
		dateModified: (post.updated ?? post.date).toISOString(),
		author: { "@id": personId },
		publisher: { "@id": personId },
		mainEntityOfPage: `${site.url}/${locale}/blog/${slug}`,
	});

	return (
		<main
			id="main"
			className={
				hasToc
					? "pt-16 pb-[var(--spacing-section)] lg:pt-44"
					: "pt-32 pb-[var(--spacing-section)] md:pt-44"
			}
		>
			{hasToc ? (
				<MobileTableOfContents
					title={dict.blog.tocTitle}
					headings={headings}
				/>
			) : null}

			<article
				className={
					hasToc ? "grid-page pt-10 md:pt-14 lg:pt-0" : "grid-page"
				}
			>
				<PostStatsProvider slug={slug}>
				<div
					className={
						hasToc
							? "col-span-12 lg:col-span-8 lg:col-start-1 xl:col-span-7 xl:col-start-2"
							: "col-span-12 lg:col-span-8 lg:col-start-3"
					}
				>
					<TransitionLink
						href={`/${locale}/blog`}
						preferBack
						className="group u-label text-text-dim hover:text-accent hover:bg-surface-inset -ml-3 inline-flex min-h-11 items-center gap-2 rounded-lg px-3 py-2.5 transition-colors duration-200"
					>
						<ArrowLeft
							aria-hidden
							size={14}
							strokeWidth={1.75}
							className="transition-transform duration-200 group-hover:-translate-x-0.5"
						/>
						{dict.blog.backToBlog}
					</TransitionLink>

					<header className="mt-10">
						<div className="flex flex-wrap items-center gap-x-3 gap-y-2">
							<time dateTime={isoDate} className="u-meta text-accent">
								{formatPostDate(post.date, locale)}
							</time>
							{updatedAt ? (
								<>
									<span aria-hidden className="u-meta text-outline">
										/
									</span>
									<span className="u-meta text-text-dim">
										{dict.blog.updatedOn}{" "}
										<time dateTime={updatedAt.toISOString()}>
											{formatPostDate(updatedAt, locale)}
										</time>
									</span>
								</>
							) : null}
							<span aria-hidden className="u-meta text-outline">
								/
							</span>
							<span className="u-meta text-text-dim">
								{post.readingMinutes} {dict.blog.readingUnit}
							</span>
							<PostViews
								oneLabel={dict.blog.viewsOne}
								manyLabel={dict.blog.viewsMany}
								numberLocale={localeTag[locale]}
							/>
						</div>

						{post.category || tags.length > 0 ? (
							<ul className="mt-4 flex flex-wrap gap-2">
								{post.category ? (
									<li>
										<span className="u-label border-rule bg-surface-inset text-text-dim inline-flex rounded-md border px-3 py-1.5">
											{post.category}
										</span>
									</li>
								) : null}
								{tags.map((tag) => (
									<li key={tag}>
										<span className="u-label border-rule bg-surface-inset text-text-dim inline-flex rounded-md border px-3 py-1.5">
											{tag}
										</span>
									</li>
								))}
							</ul>
						) : null}

						<ViewTransition
							name={`post-title-${slug}`}
							share="morph"
							default="none"
						>
							<h1 className="text-h1 u-wide mt-6 w-fit">{post.title}</h1>
						</ViewTransition>
						<p className="text-lead text-text-secondary mt-6 max-w-[58ch]">
							{post.description}
						</p>
					</header>

					{post.cover ? (
						<Image
							src={post.cover}
							alt={post.coverAlt ?? ""}
							width={1200}
							height={630}
							sizes="(max-width: 1024px) 100vw, 66vw"
							priority
							unoptimized={!post.cover.startsWith("/")}
							className="border-rule mt-10 h-auto w-full rounded-2xl border"
						/>
					) : null}

					<div className="post-body mt-12">
						<MDXRemote
							source={post.content}
							components={mdxComponents}
							options={{
								mdxOptions: {
									remarkPlugins: [remarkGfm],
									rehypePlugins: [
										rehypeHeadingIds,
										[
											rehypeShiki,
											{
												themes: {
													light: "github-light-high-contrast",
													dark: "github-dark-default",
												},
												defaultColor: false,
											},
										],
									],
								},
							}}
						/>
					</div>

					<Reactions
						title={dict.blog.reactionsTitle}
						labels={dict.blog.reactionLabels}
					/>

					<ShareButtons
						slug={slug}
						url={articleUrl}
						title={post.title}
						labels={{
							heading: dict.blog.shareTitle,
							native: dict.blog.shareNative,
							shareOn: dict.blog.shareOn,
							copyLink: dict.blog.copyLink,
							linkCopied: dict.blog.linkCopied,
						}}
					/>

					<AuthorBox
						title={dict.blog.authorTitle}
						bio={dict.blog.authorBio}
					/>

					<PostComments
						slug={slug}
						locale={locale}
						title={dict.blog.commentsTitle}
						note={dict.blog.commentsNote}
					/>

					{relatedPosts.length > 0 ? (
						<section
							aria-labelledby="related-posts-heading"
							className="mt-16"
						>
							<h2
								id="related-posts-heading"
								className="u-label text-accent"
							>
								{dict.blog.relatedTitle}
							</h2>
							<ul className="border-rule bg-surface-inset divide-rule mt-5 divide-y overflow-hidden rounded-2xl border">
								{relatedPosts.map((related) => (
									<li key={related.slug}>
										<TransitionLink
											href={`/${locale}/blog/${related.slug}`}
											className="group hover:bg-surface/60 flex flex-col gap-2 px-6 py-5 transition-colors duration-200 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
										>
											<div className="min-w-0">
												<p className="text-h3 text-text decoration-accent group-hover:text-accent underline-offset-4 transition-colors duration-200 group-hover:underline group-focus-visible:underline">
													{related.title}
												</p>
												<p className="u-label text-text-dim mt-2">
													{formatPostDate(related.date, locale)}
													{related.category ? ` / ${related.category}` : ""}
													{` / ${related.readingMinutes} ${dict.blog.readingUnit}`}
												</p>
											</div>
											<ArrowUpRight
												aria-hidden
												size={16}
												strokeWidth={1.75}
												className="text-text-dim group-hover:text-accent shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
											/>
										</TransitionLink>
									</li>
								))}
							</ul>
						</section>
					) : null}

					<div className="mt-12">
						<NewsletterSignup dict={dict.newsletter} locale={locale} />
					</div>

					<aside className="border-rule bg-surface-raised mt-12 rounded-2xl border p-6 sm:p-8 lg:p-10">
						<h2 className="text-h2 u-wide">{dict.blog.ctaTitle}</h2>
						<p className="text-body text-text-secondary mt-4 max-w-[58ch]">
							{dict.blog.ctaBody}
						</p>
						<ArrowLink
							href={`/${locale}#contact`}
							tone="action"
							analyticsEvent="contact_cta_click"
							analyticsSource="blog-article"
							className="u-meta mt-8"
						>
							{dict.blog.cta}
						</ArrowLink>
					</aside>
				</div>
				</PostStatsProvider>

				{hasToc ? (
					<DesktopTableOfContents
						title={dict.blog.tocTitle}
						headings={headings}
					/>
				) : null}
			</article>

			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: jsonLd }}
			/>
		</main>
	);
}
