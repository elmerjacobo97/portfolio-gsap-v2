type MdastNode = {
	type: string;
	lang?: string | null;
	meta?: string | null;
	value?: string;
	name?: string;
	attributes?: Array<{
		type: "mdxJsxAttribute";
		name: string;
		value: string;
	}>;
	children?: MdastNode[];
};

function extractTitle(meta?: string | null): string | undefined {
	if (!meta) return undefined;
	const match = /title="([^"]+)"/.exec(meta) ?? /title='([^']+)'/.exec(meta);
	return match?.[1]?.trim() || undefined;
}

/**
 * Remark plugin that turns fenced ```mermaid blocks into `<MermaidDiagram />`
 * JSX elements before rehype-shiki runs, so diagrams render as static themed
 * SVGs at build time instead of syntax-highlighted code blocks.
 */
export function remarkMermaid() {
	return (tree: MdastNode) => {
		function walk(node: MdastNode) {
			if (!Array.isArray(node.children)) return;

			for (let i = 0; i < node.children.length; i++) {
				const child = node.children[i];
				if (
					child.type === "code" &&
					child.lang === "mermaid" &&
					typeof child.value === "string"
				) {
					const title = extractTitle(child.meta);
					const attributes: Array<{
						type: "mdxJsxAttribute";
						name: string;
						value: string;
					}> = [{ type: "mdxJsxAttribute", name: "chart", value: child.value }];

					if (title) {
						attributes.push({
							type: "mdxJsxAttribute",
							name: "title",
							value: title,
						});
					}

					node.children[i] = {
						type: "mdxJsxFlowElement",
						name: "MermaidDiagram",
						attributes,
						children: [],
					};
					continue;
				}
				walk(child);
			}
		}

		walk(tree);
	};
}
