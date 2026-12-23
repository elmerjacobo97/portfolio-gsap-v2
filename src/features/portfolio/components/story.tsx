import { Fragment } from "react";
import Image from "next/image";

import {
	STORY_PHOTO_SIZE,
	storyLinks,
	storyPhotos,
	type StoryPhoto,
} from "@/features/portfolio/data/story";
import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionary";
import { t } from "@/shared/i18n/t";

const linkedNames = new RegExp(`(${Object.keys(storyLinks).join("|")})`);

function StoryParagraph({ text }: { text: string }) {
	return (
		<p>
			{text.split(linkedNames).map((segment) => {
				const href = storyLinks[segment];
				if (!href) return segment;

				return (
					<a key={segment} href={href} target="_blank" rel="noopener noreferrer">
						{segment}
					</a>
				);
			})}
		</p>
	);
}

function StoryFigure({
	photo,
	locale,
	sizes,
}: {
	photo: StoryPhoto;
	locale: Locale;
	sizes: string;
}) {
	return (
		<figure>
			<Image
				src={photo.src}
				alt={t(photo.alt, locale)}
				{...STORY_PHOTO_SIZE}
				sizes={sizes}
				className="m-0! h-auto"
			/>
			<figcaption className="u-meta text-text-dim mt-3">
				{t(photo.caption, locale)}
			</figcaption>
		</figure>
	);
}

/** Photos that follow the same paragraph share one row from `sm` up. */
function StoryPhotoRow({
	photos,
	locale,
}: {
	photos: readonly StoryPhoto[];
	locale: Locale;
}) {
	if (photos.length === 0) return null;

	const isPair = photos.length > 1;

	return (
		<div className={`my-10! grid gap-6 ${isPair ? "sm:grid-cols-2" : ""}`}>
			{photos.map((photo) => (
				<StoryFigure
					key={photo.src}
					photo={photo}
					locale={locale}
					sizes={
						isPair
							? "(max-width: 639px) 100vw, (max-width: 767px) 50vw, 22rem"
							: "(max-width: 767px) 100vw, 44rem"
					}
				/>
			))}
		</div>
	);
}

export function Story({
	sections,
	locale,
}: {
	sections: Dictionary["story"]["sections"];
	locale: Locale;
}) {
	return (
		<div className="post-body mt-12">
			{sections.map((section) => (
				<Fragment key={section.id}>
					<h2 id={section.id}>{section.title}</h2>
					{section.paragraphs.map((paragraph, index) => {
						const photos = storyPhotos.filter(
							({ sectionId, afterParagraph }) =>
								sectionId === section.id && afterParagraph === index,
						);

						return (
							<Fragment key={paragraph}>
								<StoryParagraph text={paragraph} />
								<StoryPhotoRow photos={photos} locale={locale} />
							</Fragment>
						);
					})}
				</Fragment>
			))}
		</div>
	);
}
