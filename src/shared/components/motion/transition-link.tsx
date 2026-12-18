"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { prefersReducedMotion } from "@/shared/lib/motion";

/** Tracks the previous pathname within the SPA so back links can restore scroll via `router.back()`. */
let lastNavigatedFrom: string | null = null;

/**
 * Internal navigation link with instant route changes and smooth in-page hash
 * scrolling that respects `prefers-reduced-motion`.
 */
export function TransitionLink({
	href,
	children,
	className,
	prefetch = true,
	scroll,
	preferBack = false,
	onClick,
	onFocus,
	onBlur,
	"aria-current": ariaCurrent,
}: {
	href: string;
	children: React.ReactNode;
	className?: string;
	prefetch?: boolean;
	scroll?: boolean;
	preferBack?: boolean;
	onClick?: React.MouseEventHandler<HTMLAnchorElement>;
	onFocus?: React.FocusEventHandler<HTMLAnchorElement>;
	onBlur?: React.FocusEventHandler<HTMLAnchorElement>;
	"aria-current"?: "page" | "location" | undefined;
}) {
	const router = useRouter();

	const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
		if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
			return;
		}

		onClick?.(e);
		if (e.defaultPrevented) return;

		if (preferBack && lastNavigatedFrom === e.currentTarget.pathname) {
			e.preventDefault();
			lastNavigatedFrom = null;
			router.back();
			return;
		}

		const sameDocument =
			e.currentTarget.pathname === window.location.pathname &&
			e.currentTarget.search === window.location.search;

		if (!sameDocument) {
			lastNavigatedFrom = window.location.pathname;
			return;
		}

		e.preventDefault();
		const reduced = prefersReducedMotion();
		const hash = e.currentTarget.hash.slice(1);
		const target = hash ? document.getElementById(hash) : null;

		window.history.replaceState(
			null,
			"",
			`${e.currentTarget.pathname}${e.currentTarget.search}${e.currentTarget.hash}`,
		);

		if (target) {
			target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
		} else {
			window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
		}
	};

	return (
		<Link
			href={href}
			prefetch={prefetch}
			scroll={scroll}
			onClick={handleClick}
			onPointerEnter={() => router.prefetch(href)}
			onFocus={onFocus}
			onBlur={onBlur}
			aria-current={ariaCurrent}
			className={className}
		>
			{children}
		</Link>
	);
}
