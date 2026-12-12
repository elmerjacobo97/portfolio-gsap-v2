"use client";

import { useEffect, useRef, type RefObject } from "react";

import { ScrollSmoother } from "@/shared/lib/gsap";

/** Keeps native modal dialogs and ScrollSmoother in sync. */
export function useScrollSmootherDialog(
	open: boolean,
	dialogRef: RefObject<HTMLDialogElement | null>,
) {
	const wasPausedRef = useRef(false);
	const lockedRef = useRef(false);

	useEffect(() => {
		const dialog = dialogRef.current;
		const smoother = ScrollSmoother.get();

		if (!open) {
			if (dialog?.open) dialog.close();
			if (lockedRef.current) {
				smoother?.paused(wasPausedRef.current);
				lockedRef.current = false;
			}
			return;
		}

		wasPausedRef.current = smoother?.paused() ?? false;
		smoother?.paused(true);
		lockedRef.current = true;
		if (dialog && !dialog.open) dialog.showModal();

		return () => {
			if (lockedRef.current) {
				smoother?.paused(wasPausedRef.current);
				lockedRef.current = false;
			}
		};
	}, [dialogRef, open]);
}
