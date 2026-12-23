const CAREER_START_YEAR = 2022;

export function getYearsOfExperience() {
	return new Date().getFullYear() - CAREER_START_YEAR;
}

export const site = {
	name: "Elmer Augusto Jacobo Otiniano",
	shortName: "Elmer Jacobo",
	email: "contacto@elmerjacobo.dev",
	phone: "+51 927 347 691",
	city: "Trujillo",
	country: "PE",
	timeZone: "America/Lima",
	url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://elmerjacobo.dev",
	whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "51927347691",
	/** One Cal.com event type per locale: title/description live in Cal, not here. */
	calLinks: {
		es: process.env.NEXT_PUBLIC_CAL_LINK ?? "elmer-jacobo-ck9x20/30min",
		en: process.env.NEXT_PUBLIC_CAL_LINK_EN ?? "elmer-jacobo-ck9x20/30min-en",
	},
	/** Public CV per locale, served from `public/cv/`. */
	cv: {
		es: "/cv/elmer-jacobo-cv.pdf",
		en: "/cv/elmer-jacobo-cv-en.pdf",
	},
	/** Blog comments live in GitHub Discussions; ids come from https://giscus.app. */
	giscus: {
		repo: "elmerjacobo97/portfolio-gsap-v2",
		repoId: process.env.NEXT_PUBLIC_GISCUS_REPO_ID ?? "",
		category: process.env.NEXT_PUBLIC_GISCUS_CATEGORY ?? "Announcements",
		categoryId: process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID ?? "",
	},
	/** Public Turnstile site key. Forms skip the widget while it is unset (local development). */
	turnstileSiteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "",
	social: [
		{ label: "LinkedIn", href: "https://linkedin.com/in/elmerjacobo97" },
		{ label: "GitHub", href: "https://github.com/elmerjacobo97" },
		{ label: "TikTok", href: "https://www.tiktok.com/@elmerjacobo.dev" },
	],
	/** Shared technology vocabulary for metadata and project context. */
	stack: [
		"React",
		"Next.js",
		"TypeScript",
		"Laravel",
		"PHP",
		"Node.js",
		"React Native",
		"Flutter",
		"PostgreSQL",
		"MySQL",
		"Prisma",
		"Eloquent",
		"Stripe",
		"Tailwind CSS",
		"Vitest",
		"Pest",
		"GSAP",
		"Generative AI",
		"AI Agents",
		"Agent Skills",
	],
} as const;
