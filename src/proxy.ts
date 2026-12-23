import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { defaultLocale, locales, type Locale } from "@/shared/i18n/config";

function negotiateLocale(acceptLanguage: string | null): Locale {
	if (!acceptLanguage) return defaultLocale;

	const ranked = acceptLanguage
		.split(",")
		.map((part) => {
			const [rawTag, ...params] = part.trim().split(";");
			const tag = rawTag.toLowerCase();
			const qParam = params.find((p) => p.trim().startsWith("q="));
			const q = qParam ? Number.parseFloat(qParam.trim().slice(2)) : 1;
			return { tag, q: Number.isNaN(q) ? 0 : q };
		})
		.filter((entry) => entry.tag && entry.q > 0)
		.sort((a, b) => b.q - a.q);

	for (const { tag } of ranked) {
		const primary = tag.split("-")[0];
		if ((locales as readonly string[]).includes(primary)) {
			return primary as Locale;
		}
	}

	return defaultLocale;
}

export function proxy(request: NextRequest) {
	const { pathname, search } = request.nextUrl;

	// Never redirect static files served from `public/` (e.g. `/resources/*.pdf`).
	if (/\.[a-z0-9]+$/i.test(pathname)) {
		return NextResponse.next();
	}

	const locale = negotiateLocale(request.headers.get("accept-language"));
	const targetPath = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;
	const destination = new URL(`${targetPath}${search}`, request.url);

	const response = NextResponse.redirect(destination, 307);
	response.headers.set("Vary", "Accept-Language");
	return response;
}

export const config = {
	matcher: ["/", "/about", "/blog", "/blog/:slug*", "/resources", "/resources/:slug*"],
};
