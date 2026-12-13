import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Geist_Mono, Sora } from "next/font/google";
import "../globals.css";

import { getDictionary } from "@/shared/i18n/get-dictionary";
import { defaultLocale, hasLocale, locales, localeTag } from "@/shared/i18n/config";
import { t } from "@/shared/i18n/t";
import { site } from "@/shared/lib/site";
import { getPosts } from "@/features/blog/services/posts";
import { projects } from "@/features/portfolio/data/projects";
import { resources } from "@/features/portfolio/data/resources";
import {
	CommandPalette,
	type CommandPaletteItem,
} from "@/shared/components/layout/command-palette";
import { Footer } from "@/shared/components/layout/footer";
import { GridOverlay } from "@/shared/components/layout/grid-overlay";
import { Nav } from "@/shared/components/layout/nav";
import { SkipLink } from "@/shared/components/layout/skip-link";
import { JsonLd } from "./_components/site-json-ld";
import { buildAlternates } from "@/shared/lib/seo";
import { Curtain } from "@/shared/components/motion/curtain";
import { Cursor } from "@/shared/components/motion/cursor";
import { Intro } from "@/shared/components/motion/intro";
import { RouteMotion } from "@/shared/components/motion/route-motion";
import { ScrollProgress } from "@/shared/components/motion/scroll-progress";
import { SmoothProvider } from "@/shared/components/motion/smooth-provider";
import { ThemeProvider } from "@/shared/components/layout/theme-provider";
import { ThemedToaster } from "@/shared/components/layout/themed-toaster";
import { AnalyticsClickTracker } from "@/shared/components/layout/analytics-click-tracker";

/**
 * Sora carries the whole display voice. Its open, geometric letterforms keep
 * the heavy uppercase headlines (`wght 800`) from fusing together. See the
 * `u-wide` utility in globals.css.
 */
const sora = Sora({
	variable: "--font-sora",
	subsets: ["latin", "latin-ext"],
	display: "swap",
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin", "latin-ext"],
	display: "swap",
});

export function generateStaticParams() {
	return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	if (!hasLocale(locale)) return {};

	const dict = await getDictionary(locale);

	return {
		metadataBase: new URL(site.url),
			title: {
				default: dict.meta.title,
				template: `%s — ${site.shortName}`,
			},
			description: dict.meta.description,
			applicationName: site.shortName,
			authors: [{ name: site.name, url: site.url }],
			creator: site.name,
			alternates: {
				...buildAlternates(locale),
				types: {
					"application/rss+xml": `/${locale}/rss.xml`,
				},
			},
			openGraph: {
				type: "website",
				siteName: site.shortName,
				title: dict.meta.title,
				description: dict.meta.description,
				url: `/${locale}`,
				locale: localeTag[locale].replace("-", "_"),
				alternateLocale: locales.flatMap((l) =>
					l === locale ? [] : [localeTag[l].replace("-", "_")],
				),
				images: [
					{
						url: `/${locale}/opengraph-image`,
						width: 1200,
						height: 630,
						alt: dict.meta.ogAlt,
					},
				],
			},
			twitter: {
				card: "summary_large_image",
				title: dict.meta.title,
				description: dict.meta.description,
				images: [{ url: `/${locale}/opengraph-image`, alt: dict.meta.ogAlt }],
			},
			robots: {
				index: true,
				follow: true,
				googleBot: { index: true, follow: true, "max-image-preview": "large" },
			},
			verification: {
				google: "HA28A2vlUFoh931DY3PLA6rnCHvNGu8ZNVCIV9gLTLc",
			},
		};
}

export default async function RootLayout({
	children,
	params,
}: {
	children: React.ReactNode;
	params: Promise<{ locale: string }>;
}) {
	const { locale: requestedLocale } = await params;

	// Keep this root layout renderable for an invalid locale. The page or
	// catch-all below can then throw `notFound()` and reach `[locale]/not-found`.
	const locale = hasLocale(requestedLocale) ? requestedLocale : defaultLocale;
	const [dict, posts] = await Promise.all([
		getDictionary(locale),
		getPosts(locale),
	]);

	// Absolute, not bare hashes: these links also work from future nested routes.
	// Nav intercepts them for smooth scrolling only when the target is on the page.
	const navLinks = [
		{ href: `/${locale}#services`, label: dict.nav.services },
		{ href: `/${locale}#experience`, label: dict.nav.experience },
		{ href: `/${locale}#projects`, label: dict.nav.projects },
		{ href: `/${locale}#about`, label: dict.nav.about },
		{ href: `/${locale}/resources`, label: dict.nav.resources },
		{ href: `/${locale}#contact`, label: dict.nav.collaborate },
		{ href: `/${locale}/blog`, label: dict.nav.blog, highlight: true },
	];

	const paletteItems: CommandPaletteItem[] = [
		...navLinks.map((link) => ({
			id: `nav-${link.href}`,
			group: "navigation" as const,
			title: link.label,
			href: link.href,
		})),
		...resources.map((resource) => ({
			id: `res-${resource.slug}`,
			group: "resources" as const,
			title: t(resource.title, locale),
			subtitle: resource.category,
			keywords: [...resource.tags, resource.slug].join(" "),
			href: `/${locale}/resources/${resource.slug}`,
		})),
		...posts.map((post) => ({
			id: `post-${post.slug}`,
			group: "blog" as const,
			title: post.title,
			subtitle: post.category ?? `${post.readingMinutes} ${dict.blog.readingUnit}`,
			keywords: [...post.tags, post.slug, post.description].join(" "),
			href: `/${locale}/blog/${post.slug}`,
		})),
		...projects.map((project) => ({
			id: `proj-${project.slug}`,
			group: "projects" as const,
			title: t(project.title, locale),
			subtitle: t(project.tagline, locale),
			keywords: [
				...project.stack,
				t(project.client, locale),
				t(project.role, locale),
			].join(" "),
			href: `/${locale}#${project.category === "experience" ? "experience" : "projects"}`,
		})),
	];

	const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
		dict.contact.whatsappPrefill,
	)}`;

	return (
		// The font variables MUST sit on <html>. `--font-sans` is declared at
		// `:root`, and custom-property substitution happens where the property is
		// declared — putting them on <body> makes `var(--font-sora)` resolve to
		// the guaranteed-invalid value and the whole type system falls back.
		<html
			lang={localeTag[locale]}
			className={`${sora.variable} ${geistMono.variable}`}
			// Extensions (LanguageTool, Grammarly…) stamp attributes on <html> before
			// React hydrates. Suppressing here covers only this element.
			suppressHydrationWarning
		>
			<body className="bg-canvas text-text">
				<ThemeProvider>
					{/*
					 * Guarantees content for no-JS visitors and for the window before
					 * hydration. The intro is server-rendered so it covers the page from
					 * the first paint — without JS to dismiss it, it must not render.
					 */}
					<noscript>
						<style>{`.intro{display:none!important}`}</style>
					</noscript>

					{/*
					 * Everything down to (and including) <Cursor/> is `position: fixed`
					 * chrome. It MUST stay a sibling of <SmoothProvider/> — the transform
					 * ScrollSmoother applies to #smooth-content creates a containing
					 * block, so a fixed element nested inside it would scroll with the
					 * page instead of staying pinned to the viewport.
					 */}
					<JsonLd
						locale={locale}
						description={dict.meta.description}
						role={dict.hero.role}
					/>

					<SkipLink label={dict.nav.skipToContent} />
					<GridOverlay />
					<Nav
						locale={locale}
						links={navLinks}
						switchLabel={dict.nav.switchTo}
						themeLabel={dict.nav.theme}
						lightThemeLabel={dict.nav.activateLight}
						darkThemeLabel={dict.nav.activateDark}
						menuLabel={dict.nav.menu}
						closeLabel={dict.nav.close}
						searchLabel={dict.nav.search}
					/>
					<CommandPalette
						locale={locale}
						items={paletteItems}
						dict={dict.commandPalette}
						whatsappHref={whatsappHref}
					/>
					<ScrollProgress />
					<Cursor />
					<Curtain />
					<Intro />

					<SmoothProvider>
						<div className="relative z-10">
							{children}
							<Footer dict={dict.footer} locale={locale} />
						</div>
					</SmoothProvider>

					<RouteMotion />
					<ThemedToaster />
				</ThemeProvider>
				<AnalyticsClickTracker />
				<Analytics />
				<SpeedInsights />
			</body>
		</html>
	);
}
