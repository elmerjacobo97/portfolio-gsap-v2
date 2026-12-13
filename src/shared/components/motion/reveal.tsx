"use client";

import { useSyncExternalStore } from "react";
import { m, useReducedMotion } from "framer-motion";

import {
	HERO_TRANSITION,
	PHONE_QUERY,
	STAGGER_STEP,
	scrollTransition,
} from "@/shared/lib/motion";

function subscribePhone(onChange: () => void) {
	const mq = window.matchMedia(PHONE_QUERY);
	mq.addEventListener("change", onChange);
	return () => mq.removeEventListener("change", onChange);
}

function getPhoneSnapshot() {
	return window.matchMedia(PHONE_QUERY).matches;
}

function getPhoneServerSnapshot() {
	return false;
}

export function useIsPhone() {
	return useSyncExternalStore(
		subscribePhone,
		getPhoneSnapshot,
		getPhoneServerSnapshot,
	);
}

/**
 * Restrained entrance for copy, mixed-content groups, and card collections:
 * - Opacity 0 -> 1 with 12px vertical rise (8px on phone).
 * - Hero variant triggers on mount (0.8s, 0s delay).
 * - Scroll variant triggers once at 15% visibility (0% when `tall`), 1s + 0.1s delay.
 * - Optional `stepIndex` adds 0.1s progression stagger on tablet/desktop only
 *   (strictly for 2-4 sibling visuals/cards communicating steps or progression).
 * - Under prefers-reduced-motion: content renders immediately with no movement.
 */
export function Reveal({
	children,
	className,
	variant = "scroll",
	stepIndex = 0,
	tall = false,
	as = "div",
}: {
	children: React.ReactNode;
	className?: string;
	variant?: "hero" | "scroll";
	stepIndex?: number;
	tall?: boolean;
	as?: "div" | "header" | "article" | "li" | "figure";
}) {
	const reduced = useReducedMotion();
	const isPhone = useIsPhone();
	const travel = isPhone ? 8 : 12;
	const staggerOffset = isPhone ? 0 : stepIndex * STAGGER_STEP;
	const Tag = m[as];

	if (reduced) {
		return <Tag className={className}>{children}</Tag>;
	}

	if (variant === "hero") {
		return (
			<Tag
				data-reveal=""
				initial={{ opacity: 0, y: travel }}
				animate={{ opacity: 1, y: 0 }}
				transition={HERO_TRANSITION}
				className={className}
			>
				{children}
			</Tag>
		);
	}

	return (
		<Tag
			data-reveal=""
			initial={{ opacity: 0, y: travel }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: tall ? "some" : 0.15 }}
			transition={scrollTransition(staggerOffset)}
			className={className}
		>
			{children}
		</Tag>
	);
}

/**
 * Restrained entrance for standalone media: scales 0.98 -> 1 with opacity 0 -> 1
 * and no translation. Unchanged on phone.
 */
export function MediaReveal({
	children,
	className,
	tall = false,
}: {
	children: React.ReactNode;
	className?: string;
	tall?: boolean;
}) {
	const reduced = useReducedMotion();

	if (reduced) {
		return <div className={className}>{children}</div>;
	}

	return (
		<m.div
			data-reveal=""
			initial={{ opacity: 0, scale: 0.98 }}
			whileInView={{ opacity: 1, scale: 1 }}
			viewport={{ once: true, amount: tall ? "some" : 0.15 }}
			transition={scrollTransition()}
			className={className}
		>
			{children}
		</m.div>
	);
}
