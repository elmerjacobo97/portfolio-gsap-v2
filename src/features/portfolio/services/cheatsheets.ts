import "server-only";

import { readFile } from "fs/promises";
import path from "path";

const RESOURCES_ROOT = path.join(process.cwd(), "content", "resources");
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function decodeHtmlEntities(input: string): string {
	return input
		.replace(/&lt;/g, "<")
		.replace(/&gt;/g, ">")
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'")
		.replace(/&amp;/g, "&");
}

function escapeAttr(input: string): string {
	return input
		.replace(/&/g, "&amp;")
		.replace(/"/g, "&quot;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;");
}

function stripTags(input: string): string {
	return decodeHtmlEntities(input.replace(/<[^>]+>/g, "")).trim();
}

/**
 * Loads the print-authored HTML cheatsheet from `content/resources/<slug>.html`,
 * strips print-only chrome (hero, page strips, footers), and upgrades every
 * command `.key` and `<pre>` block into accessible click-to-copy buttons.
 */
export async function getCheatsheetHtml(
	slug: string,
	copyLabel: string,
): Promise<string | null> {
	if (!SLUG_PATTERN.test(slug)) return null;

	let raw: string;
	try {
		raw = await readFile(path.join(RESOURCES_ROOT, `${slug}.html`), "utf8");
	} catch {
		return null;
	}

	const bodyMatch = /<body[^>]*>([\s\S]*?)<\/body>/i.exec(raw);
	if (!bodyMatch) return null;

	let html = bodyMatch[1]
		.replace(/<header class="hero">[\s\S]*?<\/header>/gi, "")
		.replace(/<div class="strip">[\s\S]*?<\/div>/gi, "")
		.replace(/<footer>[\s\S]*?<\/footer>/gi, "");

	// Turn command keys (`<span class="key">`, excluding `<span class="key text">`)
	// into real accessible `<button type="button">` elements for click-to-copy.
	html = html.replace(
		/<span class="key">([\s\S]*?)<\/span>/g,
		(_match, inner: string) => {
			const plain = stripTags(inner);
			if (!plain) return `<span class="key">${inner}</span>`;
			return `<button type="button" class="key cs-copy" data-copy="${escapeAttr(plain)}" title="${escapeAttr(`${copyLabel}: ${plain}`)}">${inner}</button>`;
		},
	);

	// Wrap `<pre>` blocks with a dedicated copy button.
	html = html.replace(
		/<pre>([\s\S]*?)<\/pre>/g,
		(_match, inner: string) => {
			const plain = stripTags(inner);
			if (!plain) return `<pre>${inner}</pre>`;
			return `<div class="cs-pre-wrap"><button type="button" class="cs-pre-copy" data-copy="${escapeAttr(plain)}">${escapeAttr(copyLabel)}</button><pre>${inner}</pre></div>`;
		},
	);

	return html.trim();
}
