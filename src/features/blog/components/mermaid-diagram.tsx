import { createHash } from "crypto";
import { renderMermaidSVG } from "beautiful-mermaid";

const SEMANTIC_CLASS_DEFS: Record<string, string> = {
	danger:
		"classDef danger fill:var(--diagram-danger-bg),stroke:var(--diagram-danger-border),color:var(--diagram-danger-text)",
	ok: "classDef ok fill:var(--diagram-ok-bg),stroke:var(--diagram-ok-border),color:var(--diagram-ok-text)",
	warn: "classDef warn fill:var(--diagram-warn-bg),stroke:var(--diagram-warn-border),color:var(--diagram-warn-text)",
	info: "classDef info fill:var(--diagram-info-bg),stroke:var(--diagram-info-border),color:var(--diagram-info-text)",
};

function appendSemanticClasses(chart: string): string {
	const extra: string[] = [];

	for (const [name, def] of Object.entries(SEMANTIC_CLASS_DEFS)) {
		const isUsed =
			new RegExp(`:::${name}\\b`).test(chart) ||
			new RegExp(`\\bclass\\s+[^\\n]*\\b${name}\\b`).test(chart);
		const isDefined = new RegExp(`\\bclassDef\\s+${name}\\b`).test(chart);

		if (isUsed && !isDefined) {
			extra.push(def);
		}
	}

	if (extra.length === 0) return chart;
	return `${chart.trimEnd()}\n${extra.join("\n")}\n`;
}

function decodeXmlEntities(text: string): string {
	return text
		.replaceAll("&amp;", "&")
		.replaceAll("&lt;", "<")
		.replaceAll("&gt;", ">")
		.replaceAll("&quot;", '"')
		.replaceAll("&#39;", "'");
}

function polishSubgraphs(svg: string): string {
	return svg.replace(
		/<g class="subgraph" data-id="([^"]+)"([^>]*)>\s*<rect([^>]*)\/>\s*<rect([^>]*)\/>\s*<text([^>]*)>([\s\S]*?)<\/text>\s*<\/g>/g,
		(
			_match,
			id: string,
			gRest: string,
			outerRect: string,
			headerRect: string,
			textAttrs: string,
			label: string,
		) => {
			const isBad = id === "bad";
			const isGood = id === "good";
			const stroke = isBad
				? "var(--diagram-danger-border)"
				: isGood
					? "var(--diagram-ok-border)"
					: "var(--_node-stroke)";
			const headerFill = isBad
				? "var(--diagram-danger-bg)"
				: isGood
					? "var(--diagram-ok-bg)"
					: "var(--_group-hdr)";
			const titleFill = isBad
				? "var(--diagram-danger-text)"
				: isGood
					? "var(--diagram-ok-text)"
					: "var(--_text)";

			const styledOuter = outerRect
				.replace(/rx="[^"]*"/, 'rx="10"')
				.replace(/ry="[^"]*"/, 'ry="10"')
				.replace(/stroke="[^"]*"/, `stroke="${stroke}"`)
				.replace(/stroke-width="[^"]*"/, 'stroke-width="1" stroke-opacity="0.45"');

			const hx = Number(/x="([^"]+)"/.exec(headerRect)?.[1] ?? 0);
			const hy = Number(/y="([^"]+)"/.exec(headerRect)?.[1] ?? 0);
			const hw = Number(/width="([^"]+)"/.exec(headerRect)?.[1] ?? 0);
			const hh = Number(/height="([^"]+)"/.exec(headerRect)?.[1] ?? 28);
			const r = 10;
			const headerPathD = `M ${hx} ${hy + hh} L ${hx} ${hy + r} Q ${hx} ${hy} ${hx + r} ${hy} L ${hx + hw - r} ${hy} Q ${hx + hw} ${hy} ${hx + hw} ${hy + r} L ${hx + hw} ${hy + hh} Z`;
			const styledHeader = `<path d="${headerPathD}" fill="${headerFill}" stroke="${stroke}" stroke-width="1" stroke-opacity="0.45" />`;

			const styledText = textAttrs
				.replace(/font-size="[^"]*"/, 'font-size="12.5"')
				.replace(/fill="[^"]*"/, `fill="${titleFill}"`);

			return `<g class="subgraph" data-id="${id}"${gRest}>\n  <rect${styledOuter}/>\n  ${styledHeader}\n  <text${styledText}>${label}</text>\n</g>`;
		},
	);
}

function fitEdgeLabelPills(svg: string): string {
	return svg.replace(
		/<g class="edge-label"([^>]*)>\s*<rect x="([^"]+)" y="([^"]+)" width="([^"]+)" height="([^"]+)"([^>]*)\/>\s*<text([^>]*)>([\s\S]*?)<\/text>\s*<\/g>/g,
		(
			_match,
			gAttrs: string,
			xStr: string,
			yStr: string,
			wStr: string,
			hStr: string,
			rectRest: string,
			textAttrs: string,
			rawLabel: string,
		) => {
			const x = Number(xStr);
			const y = Number(yStr);
			const w = Number(wStr);
			const h = Number(hStr);
			const label = decodeXmlEntities(rawLabel.replace(/<[^>]+>/g, "").trim());
			const neededW = Math.ceil(label.length * 6.8 + 18);
			const nextW = Math.max(w, neededW);
			const nextX = x - (nextW - w) / 2;
			const nextH = 24;
			const nextY = y + (h - nextH) / 2;
			const roundedRectRest = rectRest
				.replace(/rx="[^"]*"/, 'rx="6"')
				.replace(/ry="[^"]*"/, 'ry="6"')
				.replace(/fill="[^"]*"/, 'fill="var(--color-surface-raised)"')
				.replace(/stroke="[^"]*"/, 'stroke="var(--color-rule-strong)"');
			const sizedTextAttrs = textAttrs
				.replace(/font-size="[^"]*"/, 'font-size="11.5"')
				.replace(/fill="[^"]*"/, 'fill="var(--color-text)"')
				.replace(/dy="[^"]*"/, 'dy="4"');

			return `<g class="edge-label"${gAttrs}>\n  <rect x="${nextX.toFixed(1)}" y="${nextY.toFixed(1)}" width="${nextW.toFixed(1)}" height="${nextH}"${roundedRectRest}/>\n  <text${sizedTextAttrs}>${rawLabel}</text>\n</g>`;
		},
	);
}

function polishSvg(rawSvg: string, scopeId: string): string {
	const cleaned = rawSvg
		// Remove external Google Fonts import — use crisp native UI sans-serif so
		// text matches beautiful-mermaid's Inter layout metrics and stays legible.
		.replace(/@import\s+url\([^)]*\);\s*/g, "")
		.replace(
			/font-family:\s*'[^']+',\s*system-ui,\s*sans-serif;/g,
			"font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;",
		)
		// Scope arrowhead marker IDs so multiple diagrams on one page never collide.
		.replaceAll('id="arrowhead"', `id="arrowhead-${scopeId}"`)
		.replaceAll('id="arrowhead-start"', `id="arrowhead-start-${scopeId}"`)
		.replaceAll("url(#arrowhead)", `url(#arrowhead-${scopeId})`)
		.replaceAll("url(#arrowhead-start)", `url(#arrowhead-start-${scopeId})`)
		// Thicker, clearer connectors.
		.replace(
			/(<polyline class="edge"[^>]*)stroke-width="1"/g,
			'$1stroke-width="1.5"',
		)
		// Rounded 8px node cards with crisp 1.5px borders.
		.replace(
			/(<g class="node"[^>]*data-shape="rectangle"[^>]*>\s*<rect[^>]*)rx="0" ry="0"/g,
			'$1rx="8" ry="8"',
		)
		.replace(
			/(<g class="node"[^>]*>\s*<(?:rect|polygon)[^>]*)stroke-width="0\.75"/g,
			'$1stroke-width="1.5"',
		)
		.replace(
			/(<g class="node"[\s\S]*?<text[^>]*)font-weight="500"/g,
			'$1font-weight="600"',
		);

	return fitEdgeLabelPills(polishSubgraphs(cleaned));
}

export function MermaidDiagram({
	chart,
	title,
}: {
	chart: string;
	title?: string;
}) {
	const normalized = appendSemanticClasses(chart.trim());
	const scopeId = createHash("sha1")
		.update(normalized)
		.digest("hex")
		.slice(0, 8);

	const rawSvg = renderMermaidSVG(normalized, {
		bg: "var(--color-surface-inset)",
		fg: "var(--color-text)",
		line: "var(--color-rule-strong)",
		accent: "var(--color-accent)",
		muted: "var(--color-text-secondary)",
		surface: "var(--color-surface-raised)",
		border: "var(--color-rule-strong)",
		font: "Inter",
		padding: 16,
		nodeSpacing: 28,
		layerSpacing: 44,
		componentSpacing: 28,
		transparent: true,
	});

	const svg = polishSvg(rawSvg, scopeId);

	return (
		<figure className="mermaid-diagram border-rule bg-surface-inset my-8 rounded-2xl border p-5 sm:p-6">
			{title ? (
				<figcaption className="text-text mb-4 max-w-none text-base font-semibold">
					{title}
				</figcaption>
			) : null}
			<div
				className="mermaid-svg overflow-x-auto select-none"
				role="img"
				aria-label={title ?? "Diagram"}
				dangerouslySetInnerHTML={{ __html: svg }}
			/>
		</figure>
	);
}
