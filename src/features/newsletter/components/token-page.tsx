import { ArrowLeft } from "lucide-react";
import { z } from "zod";

import type { TokenActionState } from "../actions/newsletter-state";
import { NoticePanel } from "./notice-panel";
import { TokenActionForm, type TokenActionCopy } from "./token-action-form";
import type { Locale } from "@/shared/i18n/config";
import { TransitionLink } from "@/shared/components/motion/transition-link";

/** Shared layout of the confirm and unsubscribe pages. */
export function NewsletterTokenPage({
	locale,
	token,
	title,
	body,
	backLabel,
	copy,
	action,
}: {
	locale: Locale;
	token: string;
	title: string;
	body: string;
	backLabel: string;
	copy: TokenActionCopy;
	action: (
		state: TokenActionState,
		formData: FormData,
	) => Promise<TokenActionState>;
}) {
	const hasValidToken = z.uuid().safeParse(token).success;

	return (
		<main id="main" className="pt-32 pb-[var(--spacing-section)] md:pt-44">
			<div className="grid-page">
				<div className="col-span-12 lg:col-span-6 lg:col-start-3">
					<TransitionLink
						href={`/${locale}/blog`}
						className="group u-label text-text-dim hover:text-accent hover:bg-surface-inset -ml-3 inline-flex min-h-11 items-center gap-2 rounded-lg px-3 py-2.5 transition-colors duration-200"
					>
						<ArrowLeft
							aria-hidden
							size={14}
							strokeWidth={1.75}
							className="transition-transform duration-200 group-hover:-translate-x-0.5"
						/>
						{backLabel}
					</TransitionLink>

					<h1 className="text-h1 u-wide mt-10">{title}</h1>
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
