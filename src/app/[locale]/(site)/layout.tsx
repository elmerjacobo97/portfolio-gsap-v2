import { getDictionary } from "@/shared/i18n/get-dictionary";
import { defaultLocale, hasLocale } from "@/shared/i18n/config";
import { t } from "@/shared/i18n/t";
import { site } from "@/shared/lib/site";
import { getPosts } from "@/features/blog/services/posts";
import { projects } from "@/features/portfolio/data/projects";
import { resourceCategory, resources } from "@/features/portfolio/data/resources";
import {
	CommandPalette,
	type CommandPaletteItem,
} from "@/shared/components/layout/command-palette";
import { Footer } from "@/shared/components/layout/footer";
import { Nav } from "@/shared/components/layout/nav";
import { ScrollToTop } from "@/shared/components/layout/scroll-to-top";
import { SkipLink } from "@/shared/components/layout/skip-link";
import { ScrollProgress } from "@/shared/components/motion/scroll-progress";
import { JsonLd } from "./_components/site-json-ld";

/**
 * Site chrome (navigation, command palette, footer) for every public page.
 * Standalone pages such as the newsletter confirm/unsubscribe flow live outside
 * this group so they render without it.
 */
export default async function SiteLayout({
	children,
	params,
}: {
	children: React.ReactNode;
	params: Promise<{ locale: string }>;
}) {
	const { locale: requestedLocale } = await params;

	// Keep this layout renderable for an invalid locale. The page or catch-all
	// can then throw `notFound()` and reach the styled not-found page.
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
		{
			id: "nav-story",
			group: "navigation",
			title: dict.story.title,
			href: `/${locale}/about`,
		},
		...resources.map((resource) => ({
			id: `res-${resource.slug}`,
			group: "resources" as const,
			title: t(resource.title, locale),
			subtitle: resourceCategory(resource, locale),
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
		<>
			<JsonLd
				locale={locale}
				description={dict.meta.description}
				role={dict.hero.role}
			/>

			<SkipLink label={dict.nav.skipToContent} />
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
			<ScrollToTop label={dict.nav.backToTop} />

			<div className="relative z-10">
				{children}
				<Footer dict={dict.footer} locale={locale} />
			</div>
		</>
	);
}
