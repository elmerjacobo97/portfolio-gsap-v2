"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

import { prefersReducedMotion } from "@/shared/lib/motion";

/** Floating return-to-top control for long pages; appears after one viewport. */
export function ScrollToTop({ label }: { label: string }) {
	const [scrolled, setScrolled] = useState(false);
	const [focused, setFocused] = useState(false);

	useEffect(() => {
		let frame = 0;
		const update = () => {
			frame = 0;
			setScrolled(window.scrollY > window.innerHeight);
		};
		const onScroll = () => {
			if (frame) return;
			frame = window.requestAnimationFrame(update);
		};

		update();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => {
			window.removeEventListener("scroll", onScroll);
			window.cancelAnimationFrame(frame);
		};
	}, []);

	// Keeping it visible while focused avoids hiding the control the keyboard
	// user just activated once the page scrolls back to the top.
	const visible = scrolled || focused;

	return (
		<button
			type="button"
			aria-label={label}
			tabIndex={visible ? 0 : -1}
			onFocus={() => setFocused(true)}
			onBlur={() => setFocused(false)}
			onClick={() =>
				window.scrollTo({
					top: 0,
					behavior: prefersReducedMotion() ? "auto" : "smooth",
				})
			}
			className={`border-rule-strong bg-canvas/90 text-text-dim hover:border-accent hover:text-accent fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 inline-flex size-11 items-center justify-center rounded-lg border backdrop-blur-md transition-[opacity,transform,color,border-color] duration-250 ease-(--ease-motion) ${
				visible
					? "pointer-events-auto translate-y-0 opacity-100"
					: "pointer-events-none translate-y-2 opacity-0"
			}`}
		>
			<ArrowUp aria-hidden size={18} strokeWidth={1.75} />
		</button>
	);
}
