"use client";

import { Mail } from "lucide-react";

import { Reveal } from "@/shared/components/motion/reveal";
import { site } from "@/shared/lib/site";
import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionary";
import { CalButton } from "./cal-button";
import { ChannelRow } from "./channel-row";
import { ContactForm } from "./contact-form";
import { WhatsAppLink } from "./whatsapp-link";

export function Contact({
	dict,
	closeLabel,
	locale,
}: {
	dict: Dictionary["contact"];
	closeLabel: string;
	locale: Locale;
}) {
	return (
		<section
			id="contact"
			className="contact-ambient border-rule border-t py-[var(--spacing-section)]"
		>
			<div className="grid-page">
			<Reveal className="col-span-12">
				<p className="u-label text-accent mb-5">{dict.index}</p>
				<h2 className="text-display u-wide">{dict.title}</h2>
				<p className="text-lead text-text-secondary mt-8 max-w-[42ch]">
					{dict.lead}
				</p>
			</Reveal>

			<Reveal className="order-2 col-span-12 mt-14 lg:order-none lg:col-span-6 lg:mt-20">
				<div className="surface-sheen border-rule bg-surface-inset relative h-full overflow-hidden rounded-2xl border p-6 sm:p-10 lg:p-12">
					<ContactForm dict={dict.form} locale={locale} />
				</div>
			</Reveal>

			{/* Ordered by friction: WhatsApp lowest, booking next, email last. */}
			<Reveal className="order-1 col-span-12 mt-14 lg:order-none lg:col-span-6 lg:col-start-7 lg:mt-20">
				<div className="surface-sheen border-rule bg-surface-inset relative flex h-full flex-col justify-between gap-8 overflow-hidden rounded-2xl border p-6 sm:p-10 lg:p-12">
					<div>
						<p className="u-label mb-5">{dict.channelsTitle}</p>
						<div className="flex flex-col gap-3">
							<WhatsAppLink
								label={dict.whatsapp}
								prefill={dict.whatsappPrefill}
							/>
							<CalButton
								label={dict.booking}
								closeLabel={closeLabel}
								locale={locale}
							/>
							<ChannelRow
								label="Email"
								value={site.email}
								href={`mailto:${site.email}`}
								icon={Mail}
							/>
						</div>
					</div>

					<div className="border-rule border-t pt-6">
						<p className="u-label text-accent flex items-center gap-2">
							<span
								aria-hidden
								className="bg-accent inline-block size-1.5 rounded-full"
							/>
							{dict.directLabel}
						</p>
						<p className="text-body text-text-secondary mt-2.5 max-w-[46ch]">
							{dict.directNote}
						</p>
					</div>
				</div>
			</Reveal>
			</div>
		</section>
	);
}
