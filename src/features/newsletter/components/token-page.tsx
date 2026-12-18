import { z } from "zod";

import type { TokenActionState } from "../actions/newsletter-state";
import { NoticePanel } from "./notice-panel";
import { TokenActionForm, type TokenActionCopy } from "./token-action-form";
import type { Locale } from "@/shared/i18n/config";
import { BrandMark } from "@/shared/components/layout/brand-mark";
import { TransitionLink } from "@/shared/components/motion/transition-link";

/**
 * Shared layout of the confirm and unsubscribe pages. They render standalone,
 * outside the `(site)` route group, so there is no navigation or footer.
 */
export function NewsletterTokenPage({
	locale,
	token,
	title,
	body,
	copy,
	action,
}: {
	locale: Locale;
	token: string;
	title: string;
	body: string;
	copy: TokenActionCopy;
	action: (
		state: TokenActionState,
		formData: FormData,
	) => Promise<TokenActionState>;
}) {
	const hasValidToken = z.uuid().safeParse(token).success;

	return (
		<main id="main" className="flex min-h-dvh items-center py-16 md:py-24">
			<div className="grid-page">
				<div className="col-span-12 lg:col-span-6 lg:col-start-3">
					<TransitionLink
						href={`/${locale}`}
						className="group inline-flex w-fit items-center py-1"
					>
						<BrandMark />
					</TransitionLink>

					<h1 className="text-h1 u-wide mt-12">{title}</h1>
					<p className="text-lead text-text-secondary mt-6 max-w-[58ch]">
						{body}
					</p>

					{hasValidToken ? (
						<TokenActionForm action={action} token={token} copy={copy} />
					) : (
						<NoticePanel
							tone="error"
							title={copy.invalidTitle}
							body={copy.invalidBody}
						/>
					)}
				</div>
			</div>
		</main>
	);
}
