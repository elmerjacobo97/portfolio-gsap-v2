import { Reveal } from "@/shared/components/motion/reveal";
import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionary";
import { site } from "@/shared/lib/site";
import { getGithubActivity } from "../services/github";
import { GithubActivityPanel } from "./github-activity-panel";

export async function GithubActivity({
	dict,
	locale,
}: {
	dict: Dictionary["about"]["activity"];
	locale: Locale;
}) {
	const data = await getGithubActivity();
	if (!data) return null;

	const profileUrl = site.social.find((link) => link.label === "GitHub")?.href;

	return (
		<Reveal tall className="col-span-12 mt-14 lg:mt-16">
			<GithubActivityPanel
				data={data}
				profileUrl={profileUrl}
				locale={locale}
				dict={dict}
			/>
		</Reveal>
	);
}
