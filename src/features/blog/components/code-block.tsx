"use client";

import { Check, Copy } from "lucide-react";
import { type HTMLAttributes, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/shared/components/ui/button";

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
			<Button
				onClick={handleCopy}
				tone={copied ? "action" : "soft"}
				size="icon"
				aria-label={copied ? copiedLabel : copyLabel}
				title={copied ? copiedLabel : copyLabel}
				className="absolute top-3 right-3 z-10"
			>
				{copied ? (
					<Check aria-hidden size={14} strokeWidth={1.75} />
				) : (
					<Copy aria-hidden size={14} strokeWidth={1.75} />
				)}
			</Button>
			{/* The end of the first line scrolls clear of the button. */}
			<pre
				ref={preRef}
				className={`[&_.line:first-child]:pr-12 ${className ?? ""}`.trim()}
				{...props}
			>
				{children}
			</pre>
		</div>
	);
}
