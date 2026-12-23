import type { PageHeading } from "@/shared/components/layout/table-of-contents";

/**
 * Deterministic, ASCII-safe slug for markdown headings (Spanish & English).
 * Strips accents, inline markdown punctuation, and collapses whitespace to hyphens.
 */
export function slugifyHeading(raw: string): string {
	const cleaned = raw
		.replace(/`([^`]+)`/g, "$1")
		.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
		.replace(/[*_~]/g, "")
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.toLowerCase()
		.replace(/[^a-z0-9\s-]/g, "")
		.trim()
		.replace(/\s+/g, "-")
		.replace(/-+/g, "-");

	return cleaned || "section";
}

function createUniqueSlugger() {
	const counts = new Map<string, number>();
	return (raw: string) => {
		const base = slugifyHeading(raw);
		const seen = counts.get(base) ?? 0;
		counts.set(base, seen + 1);
		return seen === 0 ? base : `${base}-${seen + 1}`;
	};
}

/**
 * Extracts h2 and h3 headings from raw MDX content, skipping fenced code blocks.
 */
export function extractHeadings(markdown: string): PageHeading[] {
	const headings: PageHeading[] = [];
	const nextSlug = createUniqueSlugger();
	let inFence = false;

	for (const line of markdown.split(/\r?\n/)) {
		if (/^\s*(```|~~~)/.test(line)) {
			inFence = !inFence;
			continue;
		}
		if (inFence) continue;

		const match = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line);
		if (!match) continue;

		const level = match[1].length as 2 | 3;
		const text = match[2]
			.replace(/`([^`]+)`/g, "$1")
			.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
			.replace(/[*_~]/g, "")
			.trim();

		if (!text) continue;
		headings.push({ id: nextSlug(text), text, level });
	}

	return headings;
}

type HastNode = {
	type?: string;
	tagName?: string;
	value?: string;
	properties?: Record<string, unknown>;
	children?: HastNode[];
};

function getNodeText(node: HastNode): string {
	if (node.type === "text" && typeof node.value === "string") return node.value;
	if (!Array.isArray(node.children)) return "";
	return node.children.map(getNodeText).join("");
}

/**
 * Minimal rehype plugin that stamps deterministic `id` attributes on `h2` and
 * `h3` elements matching `extractHeadings()` without requiring external packages.
 */
export function rehypeHeadingIds() {
	return (tree: HastNode) => {
		const nextSlug = createUniqueSlugger();

		function walk(node: HastNode) {
			if (
				node.type === "element" &&
				(node.tagName === "h2" || node.tagName === "h3")
			) {
				const text = getNodeText(node).trim();
				if (text) {
					node.properties = node.properties ?? {};
					if (!node.properties.id) {
						node.properties.id = nextSlug(text);
					}
				}
			}
			if (Array.isArray(node.children)) {
				for (const child of node.children) walk(child);
			}
		}

		walk(tree);
	};
}
