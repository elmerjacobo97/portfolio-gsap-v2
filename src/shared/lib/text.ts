/** Case- and accent-insensitive compare, for client-side search filters. */
export function normalizeText(value: string) {
	return value
		.toLocaleLowerCase()
		.normalize("NFD")
		.replace(/[̀-ͯ]/g, "");
}
