import { hasLocale, locales, localeTag } from "@/shared/i18n/config";
import { getDictionary } from "@/shared/i18n/get-dictionary";
import { site } from "@/shared/lib/site";
import { getPosts } from "@/features/blog/services/posts";

export const dynamic = "force-static";

export function generateStaticParams() {
	return locales.map((locale) => ({ locale }));
}

function escapeXml(value: string): string {
	return value
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&apos;");
}

export async function GET(
	_request: Request,
	{ params }: { params: Promise<{ locale: string }> },
) {
	const { locale } = await params;
	if (!hasLocale(locale)) {
		return new Response("Not Found", { status: 404 });
	}

	const [dict, posts] = await Promise.all([
		getDictionary(locale),
		getPosts(locale),
	]);

	const feedUrl = `${site.url}/${locale}/rss.xml`;
	const blogUrl = `${site.url}/${locale}/blog`;
	const lastBuildDate = (
		posts[0]?.updated ??
		posts[0]?.date ??
		new Date()
	).toUTCString();

	const items = posts
		.map((post) => {
			const link = `${site.url}/${locale}/blog/${post.slug}`;
			const categories = [
				...(post.category ? [post.category] : []),
				...post.tags.filter(
					(tag) => tag.toLowerCase() !== post.category?.toLowerCase(),
				),
			]
				.map((cat) => `<category>${escapeXml(cat)}</category>`)
				.join("");

			return [
				"<item>",
				`<title>${escapeXml(post.title)}</title>`,
				`<link>${escapeXml(link)}</link>`,
				`<guid isPermaLink="true">${escapeXml(link)}</guid>`,
				`<pubDate>${post.date.toUTCString()}</pubDate>`,
				`<description>${escapeXml(post.description)}</description>`,
				categories,
				"</item>",
			].join("");
		})
		.join("");

	const xml = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
		"<channel>",
		`<title>${escapeXml(`${dict.blog.title} — ${site.shortName}`)}</title>`,
		`<link>${escapeXml(blogUrl)}</link>`,
		`<description>${escapeXml(dict.blog.lead)}</description>`,
		`<language>${escapeXml(localeTag[locale])}</language>`,
		`<lastBuildDate>${lastBuildDate}</lastBuildDate>`,
		`<atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />`,
		items,
		"</channel>",
		"</rss>",
	].join("");

	return new Response(xml, {
		headers: {
			"Content-Type": "application/rss+xml; charset=utf-8",
			"Cache-Control": "public, max-age=3600, s-maxage=86400",
		},
	});
}
