"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

import { MOTION_EASE, SCROLL_DELAY, SCROLL_DURATION } from "@/shared/lib/motion";

/**
 * Counts up to the leading integer in `value` once, the first time it enters
 * the viewport. Non-numeric values ("∞") render statically. Under
 * `prefers-reduced-motion: reduce`, the server-rendered value stays untouched.
 */
export function Counter({
	value,
	className,
}: {
	value: string;
	className?: string;
}) {
	const ref = useRef<HTMLSpanElement>(null);
	const inView = useInView(ref, { once: true, amount: 0.15 });
	const reduced = useReducedMotion();

	useEffect(() => {
		const el = ref.current;
		const match = /^(\d+)(.*)$/.exec(value);
		if (!el || !match || !inView || reduced) return;

		const [, digits, suffix] = match;
		const target = Number(digits);

		const controls = animate(0, target, {
			duration: SCROLL_DURATION,
			delay: SCROLL_DELAY,
			ease: MOTION_EASE,
			onUpdate: (latest) => {
				el.textContent = `${Math.round(latest)}${suffix}`;
			},
		});

		return () => {
			controls.stop();
			el.textContent = value;
		};
	}, [inView, reduced, value]);

	return (
		<span ref={ref} className={className}>
			{value}
		</span>
	);
}
