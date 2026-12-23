import type { Localized } from "@/shared/i18n/t";

/** Names in the story copy (`dict.story`) that link to the people and companies credited. */
export const storyLinks: Readonly<Record<string, string>> = {
	EDteam: "https://ed.team/",
	"Juan Pablo De la torre": "https://codigoconjuan.com/",
	ABEHA: "https://abeha.mx/",
};

export type StoryPhoto = {
	src: string;
	/** `id` of the section in `dict.story.sections`. */
	sectionId: string;
	/** Zero-based index of the paragraph the photo follows. */
	afterParagraph: number;
	alt: Localized;
	caption: Localized;
};

/** Every photo is exported at this size so the story keeps one frame. */
export const STORY_PHOTO_SIZE = { width: 1500, height: 1000 } as const;

export const storyPhotos: readonly StoryPhoto[] = [
	{
		src: "/images/story/first-desk.webp",
		sectionId: "learning",
		afterParagraph: 4,
		alt: {
			es: "Escritorio con un monitor Samsung, un teclado y una laptop sobre una mesa pequeña, con fondo oscuro",
			en: "Desk with a Samsung monitor, a keyboard, and a laptop on a small side table, against a dark background",
		},
		caption: {
			es: "Mi escritorio cuando empezaba.",
			en: "My desk when I was starting out.",
		},
	},
	{
		src: "/images/story/course-code.webp",
		sectionId: "learning",
		afterParagraph: 4,
		alt: {
			es: "Primer plano de un monitor con código HTML y JavaScript de una calculadora de propinas",
			en: "Close-up of a monitor showing HTML and JavaScript code for a tip calculator",
		},
		caption: {
			es: "2022: curso de JavaScript.",
			en: "2022: JavaScript course.",
		},
	},
	{
		src: "/images/story/react-laptop.webp",
		sectionId: "job-search",
		afterParagraph: 0,
		alt: {
			es: "MacBook con código de React y TypeScript de una app de control de gastos",
			en: "MacBook showing React and TypeScript code for an expense tracker",
		},
		caption: {
			es: "Diciembre de 2022: practicando React y TypeScript.",
			en: "December 2022: practicing React and TypeScript.",
		},
	},
	{
		src: "/images/story/current-desk.webp",
		sectionId: "today",
		afterParagraph: 1,
		alt: {
			es: "Escritorio con dos monitores apagados, una Mac mini y un parlante, en blanco y negro",
			en: "Desk with two monitors turned off, a Mac mini, and a speaker, in black and white",
		},
		caption: {
			es: "Mi escritorio en 2026: dos monitores y una Mac mini.",
			en: "My desk in 2026: two monitors and a Mac mini.",
		},
	},
];
