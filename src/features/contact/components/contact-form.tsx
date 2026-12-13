"use client";

import { useActionState, useEffect, useRef } from "react";
import { m, useReducedMotion } from "framer-motion";
import { toast } from "sonner";

import { submitContact } from "../actions/contact";
import { initialContactState } from "../actions/contact-state";
import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionary";
import { trackEvent } from "@/shared/lib/analytics";
import { subscribeContactScope } from "@/shared/lib/contact-scope";
import { MOTION_EASE } from "@/shared/lib/motion";
import { Field } from "./field";

export function ContactForm({
	dict,
	locale,
}: {
	dict: Dictionary["contact"]["form"];
	locale: Locale;
}) {
	const [state, formAction, pending] = useActionState(
		submitContact,
		initialContactState,
	);
	const reduced = useReducedMotion();
	const rootRef = useRef<HTMLDivElement>(null);
	const mountedAtRef = useRef<HTMLInputElement>(null);
	const hasSubmittedRef = useRef(false);
	const lastReportedStateRef = useRef(initialContactState);

	// Written straight to the DOM, not through state: a one-way write to an
	// external system needs no re-render (and setState in an effect would
	// trigger a cascading one). Stamping it client-side is the point — a script
	// POSTing directly to the action has no plausible value for it.
	//
	// Re-stamped on every `state` change because React 19 resets the form once
	// its action completes, which restores this input to its empty defaultValue.
	// Without the re-stamp the form is stuck rejecting every retry as "too fast".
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
			trackEvent("contact_submit", { locale, source: "contact_form" });
			toast.success(dict.successTitle, { description: dict.successBody });
			return;
		}

		const detail = state.formError ?? Object.values(state.errors ?? {})[0];
		if (detail) toast.error(dict.errorGeneric, { description: detail });
	}, [dict.errorGeneric, dict.successBody, dict.successTitle, locale, state]);

	useEffect(() => {
		let highlightTimer: number | undefined;

		const unsubscribe = subscribeContactScope(({ scopeIndex }) => {
			const option = dict.scopeOptions[scopeIndex];
			if (!option) return;

			const select = rootRef.current?.querySelector<HTMLSelectElement>(
				'select[name="scope"]',
			);
			if (!select) return;

			select.value = option;
			const field = select.closest<HTMLElement>(".field");
			if (!field) return;

			field.dataset.highlighted = "true";
			if (highlightTimer !== undefined) {
				window.clearTimeout(highlightTimer);
			}
			highlightTimer = window.setTimeout(() => {
				delete field.dataset.highlighted;
				highlightTimer = undefined;
			}, 2000);
		});

		return () => {
			unsubscribe();
			if (highlightTimer !== undefined) {
				window.clearTimeout(highlightTimer);
			}
		};
	}, [dict.scopeOptions]);

	return (
		<div ref={rootRef}>
			<form
				action={formAction}
				onSubmit={() => {
					hasSubmittedRef.current = true;
				}}
				aria-busy={pending}
				className="form-panel space-y-8"
			>
				<input type="hidden" name="locale" value={locale} />
				<input
					ref={mountedAtRef}
					type="hidden"
					name="mountedAt"
					defaultValue=""
				/>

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

				{/* defaultValue echoes the last submission back: React 19 resets an
              uncontrolled form when its action completes, so a validation
              error would otherwise wipe everything the visitor typed. */}
				<div className="grid gap-8 sm:grid-cols-2">
					<Field
						name="name"
						label={dict.name}
						placeholder={dict.namePlaceholder}
						autoComplete="name"
						required
						error={state.errors?.name}
						defaultValue={state.values?.name}
					/>
					<Field
						name="email"
						label={dict.email}
						placeholder={dict.emailPlaceholder}
						type="email"
						autoComplete="email"
						required
						error={state.errors?.email}
						defaultValue={state.values?.email}
					/>
					<Field
						name="company"
						label={dict.company}
						placeholder={dict.companyPlaceholder}
						autoComplete="organization"
						defaultValue={state.values?.company}
					/>
					<Field
						name="scope"
						label={dict.scope}
						options={dict.scopeOptions}
						defaultValue={state.values?.scope}
					/>
				</div>

				<Field
					name="message"
					label={dict.message}
					placeholder={dict.messagePlaceholder}
					textarea
					required
					error={state.errors?.message}
					defaultValue={state.values?.message}
				/>

				<button
					type="submit"
					disabled={pending}
					className="u-meta bg-accent-fill text-on-accent hover:bg-accent-fill/90 relative cursor-pointer overflow-hidden rounded-lg px-7 py-4 transition-[scale,transform,background-color,color] duration-250 ease-(--ease-motion) hover:scale-[1.01] active:scale-[0.99] disabled:cursor-wait disabled:opacity-70"
				>
					<span className="relative z-10">
						{pending ? dict.sending : dict.submit}
					</span>
					<m.span
						aria-hidden
						initial={false}
						animate={
							!pending
								? { scaleX: 0 }
								: reduced
									? { scaleX: 1 }
									: { scaleX: [0.08, 1, 0.08] }
						}
						transition={
							pending && !reduced
								? { duration: 1.4, ease: MOTION_EASE, repeat: Infinity }
								: { duration: 0.25, ease: MOTION_EASE }
						}
						className="bg-accent-fill absolute inset-x-0 bottom-0 block h-0.5 origin-left"
					/>
				</button>
				{state.ok ? (
					<div
						role="status"
						className="border-accent/40 bg-surface-inset rounded-xl border px-5 py-4"
					>
						<p className="u-label text-accent">{dict.successTitle}</p>
						<p className="text-body text-text-secondary mt-2">
							{dict.successBody}
						</p>
					</div>
				) : null}
				<p className="text-meta text-text-dim">{dict.privacyNote}</p>
				<p className="u-label min-h-[1em] text-text-dim" aria-live="polite">
					{pending ? dict.sendingHint : ""}
				</p>
				<div className="border-rule border-t pt-5">
					<p className="u-label text-accent">{dict.responseLabel}</p>
					<p className="text-body text-text-secondary mt-2 max-w-[48ch]">
						{dict.responseValue}
					</p>
				</div>
			</form>
		</div>
	);
}
