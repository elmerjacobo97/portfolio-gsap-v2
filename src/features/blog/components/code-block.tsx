"use client";

import { Check, Copy } from "lucide-react";
import { type HTMLAttributes, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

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
		const text = preRef.current?.innerText.trim() ?? "";
		if (!text) return;

		try {
			await navigator.clipboard.writeText(text);
			setCopied(true);

			const firstLine =
				text
					.split(/\r?\n/)
					.map((line) => line.trim())
					.find(Boolean) ?? "";
			const preview =
				firstLine.length > 56 ? `${firstLine.slice(0, 56)}…` : firstLine;
			toast.success(copiedLabel, {
				id: "blog-code-copy",
				description: preview || undefined,
				duration: 1800,
			});

			if (timeoutRef.current !== null) {
				window.clearTimeout(timeoutRef.current);
			}
			timeoutRef.current = window.setTimeout(() => {
				setCopied(false);
				timeoutRef.current = null;
			}, 1600);
		} catch {
			toast.error(copyLabel, { id: "blog-code-copy", duration: 2200 });
		}
	}

	return (
		<div className="group relative my-6">
			<button
				type="button"
				onClick={handleCopy}
				className={`u-label absolute top-2.5 right-2.5 z-10 inline-flex min-h-7 min-w-7 items-center gap-1.5 border px-2.5 py-1.5 transition-colors duration-200 ${
					copied
						? "bg-accent-fill border-accent-fill text-on-accent"
						: "bg-surface-raised border-rule-strong text-text hover:border-accent hover:text-accent"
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
