"use client";

import { domAnimation, LazyMotion, MotionConfig } from "framer-motion";

import { MOTION_EASE } from "@/shared/lib/motion";

/**
 * Provides lightweight Framer Motion features (`domAnimation`) and enforces
 * user reduced-motion preferences across the entire app tree.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
	return (
		<LazyMotion features={domAnimation} strict>
			<MotionConfig
				reducedMotion="user"
				transition={{ ease: MOTION_EASE }}
			>
				{children}
			</MotionConfig>
		</LazyMotion>
	);
}
