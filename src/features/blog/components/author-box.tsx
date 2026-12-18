import Image from "next/image";

import { SocialLinks } from "@/shared/components/ui/social-links";
import { site } from "@/shared/lib/site";

export function AuthorBox({ title, bio }: { title: string; bio: string }) {
	return (
		<aside
			aria-labelledby="author-heading"
			className="border-rule bg-surface-inset mt-12 flex flex-col gap-6 rounded-2xl border p-6 sm:flex-row sm:items-start sm:p-8"
		>
			<Image
				src="/images/profile/elmer-jacobo-portrait.webp"
				alt=""
				width={72}
				height={72}
				className="border-rule size-18 shrink-0 rounded-xl border object-cover"
			/>
			<div className="min-w-0">
				<h2 id="author-heading" className="u-label text-accent">
					{title}
				</h2>
				<p className="text-h3 text-text mt-3">{site.shortName}</p>
				<p className="text-body text-text-secondary mt-2 max-w-[58ch]">{bio}</p>
				<SocialLinks source="blog-article" className="mt-3" />
			</div>
		</aside>
	);
}
