export type ContactScopeDetail = {
	scopeIndex: number;
};

const CONTACT_SCOPE_EVENT = "portfolio:contact-scope";

/**
 * Decoupled Service -> Contact bridge so portfolio never imports contact.
 */
export function requestContactScope(scopeIndex: number) {
	if (typeof window === "undefined") return;
	window.dispatchEvent(
		new CustomEvent<ContactScopeDetail>(CONTACT_SCOPE_EVENT, {
			detail: { scopeIndex },
		}),
	);
}

export function subscribeContactScope(
	listener: (detail: ContactScopeDetail) => void,
): () => void {
	if (typeof window === "undefined") return () => {};

	const handleEvent = (event: Event) => {
		const detail = (event as CustomEvent<Partial<ContactScopeDetail> | undefined>)
			.detail;
		if (typeof detail?.scopeIndex !== "number") return;
		listener({ scopeIndex: detail.scopeIndex });
	};

	window.addEventListener(CONTACT_SCOPE_EVENT, handleEvent);
	return () => window.removeEventListener(CONTACT_SCOPE_EVENT, handleEvent);
}
