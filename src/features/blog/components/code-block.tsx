"use client";

import { Check, Copy } from "lucide-react";
import { type HTMLAttributes, useEffect, useRef, useState } from "react";

export function CodeBlock({
	children,
	copyLabel,
	copiedLabel,
	className,
	...props
}: HTMLAttributes<HTMLPreElement> & {
	copyLabel: string;
	copiedLabel: string;
}) {
	const preRef = useRef<HTMLPreElement>(null);
	const timeoutRef = useRef<number | null>(null);
	const [copied, setCopied] = useState(false);

	useEffect(() => {
		return () => {
			if (timeoutRef.current !== null) {
				window.clearTimeout(timeoutRef.current);
			}
		};
	}, []);

	async function handleCopy() {
		const text = preRef.current?.textContent ?? "";
		if (!text) return;

		try {
			await navigator.clipboard.writeText(text);
			setCopied(true);
			if (timeoutRef.current !== null) {
				window.clearTimeout(timeoutRef.current);
			}
			timeoutRef.current = window.setTimeout(() => {
				setCopied(false);
				timeoutRef.current = null;
			}, 2000);
		} catch {
			// Clipboard API may be unavailable in insecure contexts.
		}
	}

	return (
		<div className="group relative my-6">
			<button
				type="button"
				onClick={handleCopy}
				aria-label={copied ? copiedLabel : copyLabel}
				className={`u-label border-rule bg-surface/95 absolute top-2.5 right-2.5 z-10 inline-flex items-center gap-1.5 border px-2.5 py-1.5 transition-colors duration-200 ${
					copied
						? "border-accent text-accent"
						: "text-text-dim hover:border-accent hover:text-accent"
				}`}
			>
				{copied ? (
					<Check
						aria-hidden
						size={13}
						strokeWidth={1.5}
						strokeLinecap="square"
						strokeLinejoin="miter"
					/>
				) : (
					<Copy
						aria-hidden
						size={13}
						strokeWidth={1.5}
						strokeLinecap="square"
						strokeLinejoin="miter"
					/>
				)}
				<span>{copied ? copiedLabel : copyLabel}</span>
			</button>
			<pre
				ref={preRef}
				className={`!pt-12 ${className ?? ""}`.trim()}
				{...props}
			>
				{children}
			</pre>
		</div>
	);
}
