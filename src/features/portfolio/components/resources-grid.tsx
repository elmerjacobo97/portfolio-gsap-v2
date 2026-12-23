import { type Resource } from "../data/resources";
import { ResourceCard } from "./resource-card";
import type { Dictionary } from "@/shared/i18n/dictionary";
import type { Locale } from "@/shared/i18n/config";
import { Reveal } from "@/shared/components/motion/reveal";

/**
 * The list of cards shared by the home section (a short slice of `resources`)
 * and the `/resources` page (the full list).
 */
export function ResourcesGrid({
	resources,
	locale,
	dict,
	layout = "list",
}: {
	resources: readonly Resource[];
	locale: Locale;
	dict: Dictionary["resources"];
	layout?: "list" | "grid";
}) {
	return (
		<Reveal
			tall
			className={
				layout === "grid"
					? "resource-list grid grid-cols-1 gap-5 md:grid-cols-2"
					: "resource-list space-y-5"
			}
		>
			{resources.map((resource, index) => (
				<ResourceCard
					key={resource.slug}
					resource={resource}
					locale={locale}
					index={index}
					dict={dict}
					layout={layout}
				/>
			))}
		</Reveal>
	);
}
