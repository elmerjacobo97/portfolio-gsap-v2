import Image from "next/image";
import type {
	AnchorHTMLAttributes,
	HTMLAttributes,
	ImgHTMLAttributes,
} from "react";

import type { Locale } from "@/shared/i18n/config";
import { TransitionLink } from "@/shared/components/motion/transition-link";
import { Callout } from "./callout";
import { CodeBlock } from "./code-block";
import {
	AgentRulesFlow,
	PostgresIndexFlow,
	RateLimitFlow,
	ServerActionFlow,
	StripeWebhookFlow,
	SupabaseRlsFlow,
} from "./blog-flow-diagrams";
import { UseEffectVisualizer } from "./use-effect-visualizer";

/**
 * Only the elements that need behavior or structure deviate from raw HTML;
 * the reading typography itself lives in `.post-body` (globals.css) so the
 * MDX stays plain and the prose voice stays in one place.
 */
function MdxLink({
	href = "",
	children,
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
	if (href.startsWith("/")) {
		return <TransitionLink href={href}>{children}</TransitionLink>;
	}
	return (
		<a href={href} target="_blank" rel="noopener noreferrer">
			{children}
		</a>
	);
}

function MdxImage({
	alt = "",
	src,
	width,
	height,
	className,
}: ImgHTMLAttributes<HTMLImageElement>) {
	if (typeof src !== "string" || !src) return null;
	const parsedWidth = Number(width) || 1200;
	const parsedHeight = Number(height) || 675;

	return (
		<Image
			src={src}
			alt={alt}
			width={parsedWidth}
			height={parsedHeight}
			sizes="(max-width: 1024px) 100vw, 66vw"
			unoptimized={!src.startsWith("/")}
			className={className ? `h-auto w-full ${className}` : "h-auto w-full"}
		/>
	);
}

function MdxTable(props: HTMLAttributes<HTMLTableElement>) {
	return (
		<div className="overflow-x-auto">
			<table {...props} />
		</div>
	);
}

function createHeading(tag: "h2" | "h3", anchorLabel: string) {
	return function MdxHeading({
		id,
		children,
		className,
		...props
	}: HTMLAttributes<HTMLHeadingElement>) {
		const Tag = tag;
		return (
			<Tag
				id={id}
				className={`group scroll-mt-32 lg:scroll-mt-28 ${className ?? ""}`.trim()}
				{...props}
			>
				{children}
				{id ? (
					<a
						href={`#${id}`}
						aria-label={anchorLabel}
						className="text-text-dim hover:text-accent ml-2 inline-block font-mono text-[0.75em] font-normal no-underline opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus-visible:opacity-100"
					>
						#
					</a>
				) : null}
			</Tag>
		);
	};
}

export function createMdxComponents(
	locale: Locale,
	labels: {
		copyCode: string;
		copiedCode: string;
		copyHeadingLink: string;
	},
) {
	return {
		a: MdxLink,
		img: MdxImage,
		table: MdxTable,
		h2: createHeading("h2", labels.copyHeadingLink),
		h3: createHeading("h3", labels.copyHeadingLink),
		pre: (props: HTMLAttributes<HTMLPreElement>) => (
			<CodeBlock
				copyLabel={labels.copyCode}
				copiedLabel={labels.copiedCode}
				{...props}
			/>
		),
		Callout,
		UseEffectVisualizer: () => <UseEffectVisualizer locale={locale} />,
		StripeWebhookFlow: () => <StripeWebhookFlow locale={locale} />,
		ServerActionFlow: () => <ServerActionFlow locale={locale} />,
		SupabaseRlsFlow: () => <SupabaseRlsFlow locale={locale} />,
		AgentRulesFlow: () => <AgentRulesFlow locale={locale} />,
		PostgresIndexFlow: () => <PostgresIndexFlow locale={locale} />,
		RateLimitFlow: () => <RateLimitFlow locale={locale} />,
	};
}
