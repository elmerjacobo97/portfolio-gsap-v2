"use client";

import { m, useScroll } from "framer-motion";

/**
 * 1:1 scroll progress readout tied directly to native document scroll.
 * Not gated behind reduced motion — it has no easing or delay, functioning
 * as orientation feedback like a scrollbar.
 */
export function ScrollProgress() {
	const { scrollYProgress } = useScroll();

	return (
		<div aria-hidden className="bg-rule fixed inset-x-0 top-0 z-[70] h-0.5">
			<m.span
				className="scroll-progress-fill block h-full w-full origin-left"
				style={{ scaleX: scrollYProgress }}
			/>
		</div>
	);
}
