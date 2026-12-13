import { resources } from "../data/resources";
import { ResourcesGrid } from "./resources-grid";
import type { Dictionary } from "@/shared/i18n/dictionary";
import type { Locale } from "@/shared/i18n/config";
import { ArrowLink } from "@/shared/components/ui/arrow-link";
import { SectionHeader } from "@/shared/components/ui/section-header";

// Enough to show real variety on mobile without turning the home page into a
// scroll of PDF cards; the rest lives on the dedicated /resources page.
const HOME_LIMIT = 4;

export function Resources({
	dict,
	locale,
}: {
	dict: Dictionary["resources"];
	locale: Locale;
}) {
	const preview = resources.slice(0, HOME_LIMIT);
	const hasMore = resources.length > HOME_LIMIT;

	return (
		<section
			id="resources"
			aria-label={dict.title}
			className="border-rule border-t py-[var(--spacing-section)]"
		>
			<div className="grid-page">
				<SectionHeader index={dict.index} title={dict.title} lead={dict.lead} />
			</div>

			<div className="grid-page mt-16 md:mt-20">
				<div className="col-span-12 lg:col-span-10 lg:col-start-2">
					<ResourcesGrid resources={preview} locale={locale} dict={dict} />

					{hasMore ? (
						<div className="mt-10 flex justify-center">
							<ArrowLink
								href={`/${locale}/resources`}
								tone="outline"
								analyticsEvent="resource_view"
								analyticsSource="view-all"
								className="u-meta"
							>
								{dict.viewAllLabel}
							</ArrowLink>
						</div>
					) : null}
				</div>
			</div>
		</section>
	);
}
