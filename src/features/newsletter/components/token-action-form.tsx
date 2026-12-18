"use client";

import { useActionState } from "react";

import type { TokenActionState } from "../actions/newsletter-state";
import { initialTokenActionState } from "../actions/newsletter-state";
import { NoticePanel } from "./notice-panel";
import { Button } from "@/shared/components/ui/button";

export type TokenActionCopy = {
	button: string;
	doneTitle: string;
	doneBody: string;
	invalidTitle: string;
	invalidBody: string;
	error: string;
};

/**
 * Confirm and unsubscribe both mutate on a click, never on page load: mail
 * scanners prefetch links, and a GET that changes state would confirm or
 * unsubscribe people on their behalf.
 */
export function TokenActionForm({
	action,
	token,
	copy,
}: {
	action: (
		state: TokenActionState,
		formData: FormData,
	) => Promise<TokenActionState>;
	token: string;
	copy: TokenActionCopy;
}) {
	const [state, formAction, pending] = useActionState(
		action,
		initialTokenActionState,
	);

	if (state.status === "done") {
		return (
			<NoticePanel
				tone="success"
				title={copy.doneTitle}
				body={copy.doneBody}
			/>
		);
	}

	if (state.status === "invalid") {
		return (
			<NoticePanel
				tone="error"
				title={copy.invalidTitle}
				body={copy.invalidBody}
			/>
		);
	}

	return (
		<form action={formAction} aria-busy={pending} className="mt-8">
			<input type="hidden" name="token" value={token} />
			<Button type="submit" disabled={pending}>
				{copy.button}
			</Button>
			{state.status === "error" ? (
				<p role="alert" className="u-label text-alert-500 mt-4">
					{copy.error}
				</p>
			) : null}
		</form>
	);
}
