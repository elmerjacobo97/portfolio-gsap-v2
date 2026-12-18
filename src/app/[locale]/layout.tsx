import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { GeistMono } from "geist/font/mono";
import { GeistPixel } from "geist/font/pixel/variable";
import "../globals.css";

import { getDictionary } from "@/shared/i18n/get-dictionary";
import { defaultLocale, hasLocale, locales, localeTag } from "@/shared/i18n/config";
import { site } from "@/shared/lib/site";
import { buildAlternates } from "@/shared/lib/seo";
import { MotionProvider } from "@/shared/components/motion/motion-provider";
import { ThemeProvider } from "@/shared/components/layout/theme-provider";
import { ThemedToaster } from "@/shared/components/layout/themed-toaster";
import { AnalyticsClickTracker } from "@/shared/components/layout/analytics-click-tracker";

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
	// catch-all can then throw `notFound()` and reach `(site)/not-found`.
	const locale = hasLocale(requestedLocale) ? requestedLocale : defaultLocale;

	return (
		// The font variables MUST sit on <html>. `--font-sans` and `--font-mono`
		// are declared at `:root`, and custom-property substitution happens where
		// the property is declared — putting them on <body> makes
		// `var(--font-geist-pixel)` and `var(--font-geist-mono)` resolve to the
		// guaranteed-invalid value and the whole type system falls back.
		<html
			lang={localeTag[locale]}
			className={`${GeistPixel.variable} ${GeistMono.variable}`}
			// Extensions (LanguageTool, Grammarly…) stamp attributes on <html> before
			// React hydrates. Suppressing here covers only this element.
			suppressHydrationWarning
		>
			<body className="bg-canvas text-text">
				<ThemeProvider>
					<MotionProvider>
						{/* Guarantees visible content for no-JS visitors and crawlers. */}
						<noscript>
							<style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
						</noscript>

						{children}

						<ThemedToaster />
					</MotionProvider>
				</ThemeProvider>
				<AnalyticsClickTracker />
				<Analytics />
				<SpeedInsights />
			</body>
		</html>
	);
}
