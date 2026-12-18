import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { confirmSubscription } from "@/features/newsletter/actions/newsletter";
import { NewsletterTokenPage } from "@/features/newsletter/components/token-page";
import { hasLocale } from "@/shared/i18n/config";
import { getDictionary } from "@/shared/i18n/get-dictionary";

type Props = {
	params: Promise<{ locale: string }>;
	searchParams: Promise<{ token?: string | string[] }>;
};

export async function generateMetadata({
	params,
}: Pick<Props, "params">): Promise<Metadata> {
	const { locale } = await params;
	if (!hasLocale(locale)) return {};

	const dict = await getDictionary(locale);
	return {
		title: dict.newsletter.confirm.title,
		robots: { index: false, follow: false },
	};
}

export default async function ConfirmSubscriptionPage({
	params,
	searchParams,
}: Props) {
	const { locale } = await params;
	if (!hasLocale(locale)) notFound();

	const { token } = await searchParams;
	const dict = await getDictionary(locale);
	const { confirm, errors } = dict.newsletter;

	return (
		<NewsletterTokenPage
			locale={locale}
			token={typeof token === "string" ? token : ""}
			title={confirm.title}
			body={confirm.body}
			backLabel={dict.blog.backToBlog}
			copy={{ ...confirm, error: errors.generic }}
			action={confirmSubscription}
		/>
	);
}
