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

/** A photo mounted on paper, with its caption written on the margin. */
function StoryPrint({
	photo,
	locale,
	sizes,
	captionFirst = false,
	className,
}: {
	photo: StoryPhoto;
	locale: Locale;
	sizes: string;
	captionFirst?: boolean;
	className: string;
}) {
	return (
		<figure
			className={`border-rule text-on-print flex rounded-lg border p-2 sm:p-3 ${captionFirst ? "flex-col-reverse" : "flex-col"} ${className}`}
		>
			<Image
				src={photo.src}
				alt={t(photo.alt, locale)}
				{...STORY_PHOTO_SIZE}
				sizes={sizes}
				style={{ filter: `brightness(${photo.brightness})` }}
				className="m-0! h-auto rounded-xs! border-0!"
			/>
			<figcaption
				className={`text-body px-1 leading-snug sm:text-lg ${captionFirst ? "pb-2 sm:pb-3" : "pt-2 sm:pt-3"}`}
			>
				{t(photo.caption, locale)}
			</figcaption>
		</figure>
	);
}

/** One photo is a loose print; two after the same paragraph overlap as then and now. */
function StoryPrints({
	photos,
	locale,
}: {
	photos: readonly StoryPhoto[];
	locale: Locale;
}) {
	const [first, second] = photos;
	if (!first) return null;

	if (!second) {
		return (
			<div className="my-12!">
				<StoryPrint
					photo={first}
					locale={locale}
					sizes="(max-width: 767px) 90vw, 38rem"
					className="bg-print mx-auto w-11/12 -rotate-2 sm:w-5/6"
				/>
			</div>
		);
	}

	return (
		<div className="my-12!">
			<StoryPrint
				photo={first}
				locale={locale}
				sizes="(max-width: 767px) 75vw, 31rem"
				captionFirst
				className="bg-print w-3/4 -rotate-3 sm:w-2/3"
			/>
			<StoryPrint
				photo={second}
				locale={locale}
				sizes="(max-width: 767px) 75vw, 31rem"
				className="bg-print-accent relative -mt-[16%] ml-auto w-3/4 rotate-2 sm:w-2/3"
			/>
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
								<StoryPrints photos={photos} locale={locale} />
							</Fragment>
						);
					})}
				</Fragment>
			))}
		</div>
	);
}
