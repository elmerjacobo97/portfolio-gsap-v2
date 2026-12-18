"use client";

import { useActionState, useEffect, useRef } from "react";
import { toast } from "sonner";

import { subscribeToNewsletter } from "../actions/newsletter";
import { initialSubscribeState } from "../actions/newsletter-state";
import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionary";
import { trackEvent } from "@/shared/lib/analytics";
import { site } from "@/shared/lib/site";
import { Button } from "@/shared/components/ui/button";
import { Field } from "@/shared/components/ui/field";
import { TurnstileWidget } from "@/shared/components/ui/turnstile-widget";

export function NewsletterForm({
	dict,
	locale,
}: {
	dict: Dictionary["newsletter"];
	locale: Locale;
}) {
	const [state, formAction, pending] = useActionState(
		subscribeToNewsletter,
		initialSubscribeState,
	);
	const mountedAtRef = useRef<HTMLInputElement>(null);
	const hasSubmittedRef = useRef(false);
	const lastReportedStateRef = useRef(initialSubscribeState);

	// Stamped client-side on purpose (see the contact form): a script POSTing
	// straight to the action has no plausible value. Re-stamped on every state
	// change because React 19 resets the form when its action completes.
	useEffect(() => {
		if (mountedAtRef.current) {
			mountedAtRef.current.value = String(Date.now());
		}
	}, [state]);

	useEffect(() => {
		if (!hasSubmittedRef.current || lastReportedStateRef.current === state)
			return;
		lastReportedStateRef.current = state;

		if (state.ok) {
			trackEvent("newsletter_subscribe", { locale });
			toast.success(dict.successTitle, { description: dict.successBody });
		}
	}, [dict.successBody, dict.successTitle, locale, state]);

	if (state.ok) {
		return (
			<div
				role="status"
				className="border-accent/40 bg-surface mt-8 rounded-xl border px-5 py-4"
			>
				<p className="u-label text-accent">{dict.successTitle}</p>
				<p className="text-body text-text-secondary mt-2">{dict.successBody}</p>
			</div>
		);
	}

	return (
		<form
			action={formAction}
			onSubmit={() => {
				hasSubmittedRef.current = true;
			}}
			aria-busy={pending}
			className="mt-8"
		>
			<input type="hidden" name="locale" value={locale} />
			<input ref={mountedAtRef} type="hidden" name="mountedAt" defaultValue="" />

			{/* Honeypot. Hidden from sight, from tab order and from a11y. */}
			<div aria-hidden className="sr-only">
				<label htmlFor="company_website">Website</label>
				<input
					id="company_website"
					name="company_website"
					type="text"
					tabIndex={-1}
					autoComplete="off"
				/>
			</div>

			{site.turnstileSiteKey ? (
				<TurnstileWidget
					siteKey={site.turnstileSiteKey}
					locale={locale}
					resetKey={state}
				/>
			) : null}

			<Field
				name="email"
				label={dict.emailLabel}
				placeholder={dict.emailPlaceholder}
				type="email"
				autoComplete="email"
				required
				error={state.error}
				defaultValue={state.email}
				action={
					<Button type="submit" disabled={pending} className="shrink-0 sm:px-7">
						{pending ? dict.sending : dict.submit}
					</Button>
				}
			/>
			<p className="text-meta text-text-dim mt-4 max-w-[48ch]">
				{dict.privacyNote}
			</p>
		</form>
	);
}
