import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { GeistMono } from "geist/font/mono";
import { GeistPixel } from "geist/font/pixel/variable";

import "./globals.css";

import { site } from "@/shared/lib/site";
import { defaultLocale, localeTag } from "@/shared/i18n/config";
import { getDictionary } from "@/shared/i18n/get-dictionary";
import { NotFoundContent } from "@/shared/components/layout/not-found-content";
import { ThemeProvider } from "@/shared/components/layout/theme-provider";
import { ThemedToaster } from "@/shared/components/layout/themed-toaster";

export async function generateMetadata(): Promise<Metadata> {
	const dict = await getDictionary(defaultLocale);

	return {
		title: `${dict.notFound.title} — ${site.shortName}`,
		description: dict.notFound.body,
	};
}

/**
 * The global 404 bypasses `[locale]/layout.tsx`, so it owns the document shell,
 * fonts, and global stylesheet instead of relying on the localized layout.
 */
export default async function GlobalNotFound() {
	const dict = await getDictionary(defaultLocale);

	return (
		<html
			lang={localeTag[defaultLocale]}
			className={`${GeistPixel.variable} ${GeistMono.variable}`}
			suppressHydrationWarning
		>
			<body className="bg-canvas text-text">
				<ThemeProvider>
					<NotFoundContent copy={dict.notFound} href={`/${defaultLocale}`} />
					<ThemedToaster />
				</ThemeProvider>
				<Analytics />
				<SpeedInsights />
			</body>
		</html>
	);
}
