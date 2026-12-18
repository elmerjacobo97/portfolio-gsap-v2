import { NewsletterForm } from "./newsletter-form";
import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionary";

/** One per page: the form field ids are fixed. */
export function NewsletterSignup({
	dict,
	locale,
}: {
	dict: Dictionary["newsletter"];
	locale: Locale;
}) {
	return (
		<aside
			aria-labelledby="newsletter-heading"
			className="border-rule bg-surface-inset rounded-2xl border p-6 sm:p-8 lg:p-10"
		>
			<h2 id="newsletter-heading" className="text-h2 u-wide">
				{dict.title}
			</h2>
			<p className="text-body text-text-secondary mt-4 max-w-[58ch]">
				{dict.body}
			</p>
			<NewsletterForm dict={dict} locale={locale} />
		</aside>
	);
}
