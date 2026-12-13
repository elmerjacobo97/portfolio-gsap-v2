"use client";

import { useEffect, useRef, type RefObject } from "react";

let openDialogCount = 0;
let previousOverflow = "";

function lockDocumentScroll() {
	if (openDialogCount === 0) {
		previousOverflow = document.documentElement.style.overflow;
		document.documentElement.style.overflow = "hidden";
	}
	openDialogCount += 1;
}

function unlockDocumentScroll() {
	openDialogCount = Math.max(0, openDialogCount - 1);
	if (openDialogCount === 0) {
		document.documentElement.style.overflow = previousOverflow;
	}
}

/** Keeps native modal `<dialog>` elements open/closed and locks background scroll. */
export function useModalDialog(
	open: boolean,
	dialogRef: RefObject<HTMLDialogElement | null>,
) {
	const lockedRef = useRef(false);

	useEffect(() => {
		const dialog = dialogRef.current;

		if (!open) {
			if (dialog?.open) dialog.close();
			if (lockedRef.current) {
				unlockDocumentScroll();
				lockedRef.current = false;
			}
			return;
		}

		if (!lockedRef.current) {
			lockDocumentScroll();
			lockedRef.current = true;
		}
		if (dialog && !dialog.open) dialog.showModal();

		return () => {
			if (lockedRef.current) {
				unlockDocumentScroll();
				lockedRef.current = false;
			}
		};
	}, [dialogRef, open]);
}
