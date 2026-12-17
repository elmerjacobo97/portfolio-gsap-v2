"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Menu, Search } from "lucide-react";
import { usePathname } from "next/navigation";

import type { Locale } from "@/shared/i18n/config";
import { cn } from "@/shared/lib/cn";
import type { NavLink } from "./nav-types";
import { TransitionLink } from "@/shared/components/motion/transition-link";
import { BrandMark } from "./brand-mark";
import { openCommandPalette } from "./command-palette";
import { LocaleSwitcher } from "./locale-switcher";
import { MobileMenu } from "./mobile-menu";
import { ThemeToggle } from "./theme-toggle";

const subscribeNoop = () => () => {};

function getShortcutSnapshot(): string {
	const nav = navigator as Navigator & {
		userAgentData?: { platform?: string };
	};
	const platform =
		nav.userAgentData?.platform ?? navigator.platform ?? navigator.userAgent;
	return /mac|iphone|ipad|ipod/i.test(platform) ? "⌘K" : "Ctrl K";
}

function getShortcutServerSnapshot(): string {
	return "Ctrl K";
}

export function Nav({
	locale,
	links,
	switchLabel,
	themeLabel,
	lightThemeLabel,
	darkThemeLabel,
	menuLabel,
	closeLabel,
	searchLabel,
}: {
	locale: Locale;
	links: readonly NavLink[];
	switchLabel: string;
	themeLabel: string;
	lightThemeLabel: string;
	darkThemeLabel: string;
	menuLabel: string;
	closeLabel: string;
	searchLabel: string;
}) {
	const [open, setOpen] = useState(false);
	const [activeSectionHref, setActiveSectionHref] = useState<string | null>(null);
	const pathname = usePathname();
	const shortcutLabel = useSyncExternalStore(
		subscribeNoop,
		getShortcutSnapshot,
		getShortcutServerSnapshot,
	);

	// Scroll-spy: highlight the link whose home-page section crosses the mid-band
	// of the viewport. Sections missing from the page (blog, 404) are skipped.
	useEffect(() => {
		const entries = links.flatMap((link) => {
			const sectionId = link.href.split("#")[1];
			const section = sectionId ? document.getElementById(sectionId) : null;
			return section ? [{ section, href: link.href }] : [];
		});

		if (entries.length === 0) return;

		const visible = new Set<string>();
		const observer = new IntersectionObserver(
			(records) => {
				records.forEach((record) => {
					const match = entries.find((item) => item.section === record.target);
					if (!match) return;
					if (record.isIntersecting) visible.add(match.href);
					else visible.delete(match.href);
				});

				const active = entries.find((item) => visible.has(item.href));
				setActiveSectionHref(active ? active.href : null);
			},
			{ rootMargin: "-35% 0px -55% 0px", threshold: 0 },
		);

		entries.forEach(({ section }) => observer.observe(section));

		return () => {
			observer.disconnect();
			setActiveSectionHref(null);
		};
	}, [links, pathname]);

	const isActive = (href: string) =>
		href.includes("#")
			? activeSectionHref === href
			: pathname.startsWith(href);

	return (
		<>
			<header
				data-nav
				className="bg-canvas/80 border-rule fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md"
			>
				<div className="grid-page items-center py-3">
					{/* `py-3` on each nav link: 12px mono gives a ~37px hit box, above
              the 24px minimum touch target (axe: target-size). */}
					<TransitionLink
						href={`/${locale}`}
						className="group col-span-6 inline-flex w-fit items-center py-1 xl:col-span-1"
					>
						<BrandMark />
					</TransitionLink>

					<nav
						aria-label="Primary"
						className="relative z-10 col-span-6 hidden items-center justify-center gap-1 xl:col-span-9 xl:flex 2xl:gap-1.5"
					>
						{links.map((link) => (
							<TransitionLink
								key={link.href}
								href={link.href}
								aria-current={isActive(link.href) ? "location" : undefined}
								className={cn(
									"u-label hover:text-accent hover:bg-surface-inset focus-visible:text-accent inline-flex items-center rounded-lg px-3.5 py-2 tracking-[0.12em] text-[0.75rem] whitespace-nowrap transition-colors duration-200",
									isActive(link.href)
										? "bg-surface-raised text-accent"
										: link.highlight
											? "text-text"
											: "text-text-dim",
								)}
							>
								{link.highlight && (
									<span
										aria-hidden
										className="relative mr-2 inline-flex size-1.5 shrink-0"
									>
										<span className="bg-accent-fill absolute inset-0 rounded-full motion-safe:animate-[ping_1.6s_ease-out_3]" />
										<span className="bg-accent-fill relative size-1.5 rounded-full" />
									</span>
								)}
								{link.label}
							</TransitionLink>
						))}
					</nav>

					<div className="col-span-6 flex items-center justify-end gap-2.5 xl:col-span-2">
						<button
							type="button"
							onClick={openCommandPalette}
							aria-label={searchLabel}
							className="u-label text-text-dim hover:text-accent hover:bg-surface-inset inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 transition-colors duration-200"
						>
							<Search aria-hidden size={14} strokeWidth={1.75} />
							<kbd className="hidden font-mono text-[0.6875rem] sm:pointer-fine:inline">
								{shortcutLabel}
							</kbd>
						</button>
						<LocaleSwitcher locale={locale} label={switchLabel} />
						<ThemeToggle
							label={themeLabel}
							lightLabel={lightThemeLabel}
							darkLabel={darkThemeLabel}
						/>
						<button
							type="button"
							onClick={() => setOpen(true)}
							aria-expanded={open}
							className={cn(
								"u-label text-text hover:text-accent hover:bg-surface-inset inline-flex items-center gap-2 rounded-lg px-3 py-2 transition-colors duration-200 xl:hidden",
							)}
						>
							{menuLabel}
							<Menu aria-hidden size={14} strokeWidth={1.75} />
						</button>
					</div>
				</div>
			</header>

			<MobileMenu
				open={open}
				onCloseAction={() => setOpen(false)}
				onNavigateAction={() => setOpen(false)}
				links={links}
				label={menuLabel}
				closeLabel={closeLabel}
			/>
		</>
	);
}
