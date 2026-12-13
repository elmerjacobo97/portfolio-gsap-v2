import type { Transition } from "framer-motion";

export const REDUCED = "(prefers-reduced-motion: reduce)";
export const PHONE_QUERY = "(max-width: 767px)";

/** Restrained ease-out curve shared across all entrances and micro-interactions. */
export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

export const HERO_DURATION = 0.8;
export const SCROLL_DURATION = 1;
export const SCROLL_DELAY = 0.1;
export const STAGGER_STEP = 0.1;

export const HERO_TRANSITION: Transition = {
	duration: HERO_DURATION,
	delay: 0,
	ease: MOTION_EASE,
};

export const INTERACTION_TRANSITION: Transition = {
	duration: 0.25,
	delay: 0,
	ease: MOTION_EASE,
};

export const BUTTON_HOVER = { scale: 1.01 } as const;
export const BUTTON_TAP = { scale: 0.99 } as const;

export function prefersReducedMotion(): boolean {
	if (typeof window === "undefined") return false;
	return window.matchMedia(REDUCED).matches;
}

export function scrollTransition(delayOffset = 0): Transition {
	return {
		duration: SCROLL_DURATION,
		delay: SCROLL_DELAY + delayOffset,
		ease: MOTION_EASE,
	};
}
