"use client";

import { useEffect, useRef } from "react";

import type { Locale } from "@/shared/i18n/config";

type TurnstileApi = {
	render: (
		container: HTMLElement,
		options: {
			sitekey: string;
			appearance: "interaction-only";
			language: string;
		},
	) => string;
	reset: (widgetId: string) => void;
	remove: (widgetId: string) => void;
};

declare global {
	interface Window {
		turnstile?: TurnstileApi;
	}
}

const SCRIPT_SRC =
	"https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

let scriptPromise: Promise<TurnstileApi> | null = null;

function loadTurnstile() {
	scriptPromise ??= new Promise<TurnstileApi>((resolve, reject) => {
		const script = document.createElement("script");
		script.src = SCRIPT_SRC;
		script.async = true;
		script.onload = () => {
			if (window.turnstile) resolve(window.turnstile);
			else reject(new Error("Turnstile loaded without its global"));
		};
		script.onerror = () => {
			scriptPromise = null;
			reject(new Error("Turnstile script failed to load"));
		};
		document.head.append(script);
	});
	return scriptPromise;
}

/**
 * Renders inside the `<form>`, where Turnstile adds the hidden
 * `cf-turnstile-response` input the Server Action verifies. `interaction-only`
 * keeps it invisible unless Cloudflare needs the visitor to prove something.
 *
 * Tokens are single use: change `resetKey` after every submission (the forms
 * pass their action state) to get a fresh one.
 */
export function TurnstileWidget({
	siteKey,
	locale,
	resetKey,
}: {
	siteKey: string;
	locale: Locale;
	resetKey: unknown;
}) {
	const containerRef = useRef<HTMLDivElement>(null);
	const widgetIdRef = useRef<string | null>(null);

	useEffect(() => {
		let cancelled = false;

		loadTurnstile()
			.then((turnstile) => {
				if (cancelled || !containerRef.current) return;
				widgetIdRef.current = turnstile.render(containerRef.current, {
					sitekey: siteKey,
					appearance: "interaction-only",
					language: locale,
				});
			})
			.catch((error) => console.error("[turnstile]", error));

		return () => {
			cancelled = true;
			if (widgetIdRef.current) {
				window.turnstile?.remove(widgetIdRef.current);
				widgetIdRef.current = null;
			}
		};
	}, [siteKey, locale]);

	useEffect(() => {
		if (widgetIdRef.current) window.turnstile?.reset(widgetIdRef.current);
	}, [resetKey]);

	return <div ref={containerRef} />;
}
