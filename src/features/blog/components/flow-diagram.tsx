"use client";

import { useEffect, useId, useRef, useState } from "react";
import { m } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, RotateCcw } from "lucide-react";

import type { Locale } from "@/shared/i18n/config";
import { cn } from "@/shared/lib/cn";
import { INTERACTION_TRANSITION } from "@/shared/lib/motion";

export type FlowModeKey = "a" | "b";
export type NodeIndex = 0 | 1 | 2 | 3;

export type FlowStep = {
	id: string;
	activeNode: NodeIndex;
	activeArrows: readonly (0 | 1 | 2)[];
	highlightLoop?: boolean;
	dimmedNodes?: readonly NodeIndex[];
	nodeSubtitles: readonly [string, string, string, string];
	caption: string;
};

export type FlowDiagramSpec = {
	heading: string;
	subtitle: string;
	modeA: {
		label: string;
		steps: readonly FlowStep[];
	};
	modeB: {
		label: string;
		steps: readonly FlowStep[];
	};
	nodes: readonly [string, string, string, string];
	idleSubtitles: readonly [string, string, string, string];
	idleCaption: string;
	loop?: {
		from: NodeIndex;
		to: NodeIndex;
		label: string;
	};
};

const STEP_DELAY_MS = 1800;

const UI_COPY: Record<
	Locale,
	{
		reset: string;
		prev: string;
		next: string;
		stepOf: (current: number, total: number) => string;
	}
> = {
	es: {
		reset: "Reiniciar",
		prev: "Anterior",
		next: "Siguiente",
		stepOf: (current, total) => `Paso ${current} / ${total}`,
	},
	en: {
		reset: "Reset",
		prev: "Previous",
		next: "Next",
		stepOf: (current, total) => `Step ${current} / ${total}`,
	},
};

const NODE_LAYOUT = [
	{ x: 16, width: 120, cx: 76 },
	{ x: 180, width: 130, cx: 245 },
	{ x: 354, width: 126, cx: 417 },
	{ x: 520, width: 106, cx: 573 },
] as const;

const ARROWS = [
	{ x1: 138, x2: 176 },
	{ x1: 312, x2: 350 },
	{ x1: 482, x2: 516 },
] as const;

export function FlowDiagram({
	locale,
	spec,
}: {
	locale: Locale;
	spec: FlowDiagramSpec;
}) {
	const ui = UI_COPY[locale];
	const uid = useId().replace(/:/g, "");
	const mutedArrowId = `fd-muted-${uid}`;
	const accentArrowId = `fd-accent-${uid}`;

	const [mode, setMode] = useState<FlowModeKey | null>(null);
	const [stepIdx, setStepIdx] = useState<number>(-1);
	const timersRef = useRef<number[]>([]);

	function clearTimers() {
		for (const id of timersRef.current) window.clearTimeout(id);
		timersRef.current = [];
	}

	useEffect(() => clearTimers, []);

	function startAutoPlay(nextMode: FlowModeKey) {
		clearTimers();
		const steps = nextMode === "a" ? spec.modeA.steps : spec.modeB.steps;
		setMode(nextMode);
		setStepIdx(0);

		steps.slice(1).forEach((_, idx) => {
			const id = window.setTimeout(() => {
				setStepIdx(idx + 1);
			}, (idx + 1) * STEP_DELAY_MS);
			timersRef.current.push(id);
		});
	}

	function reset() {
		clearTimers();
		setMode(null);
		setStepIdx(-1);
	}

	const activeSteps =
		mode === "a"
			? spec.modeA.steps
			: mode === "b"
				? spec.modeB.steps
				: null;
	const currentStep =
		activeSteps && stepIdx >= 0 ? activeSteps[stepIdx] : null;

	function goToStep(index: number) {
		if (!activeSteps) return;
		clearTimers();
		const clamped = Math.max(0, Math.min(activeSteps.length - 1, index));
		setStepIdx(clamped);
	}

	const dimmed = new Set<NodeIndex>(currentStep?.dimmedNodes ?? []);
	const activeArrows = new Set<number>(currentStep?.activeArrows ?? []);
	const activeNode: NodeIndex = currentStep ? currentStep.activeNode : 0;
	const showLoop = Boolean(currentStep?.highlightLoop);
	const loopDimmed = Boolean(
		spec.loop &&
			(dimmed.has(spec.loop.from) || dimmed.has(spec.loop.to)),
	);

	const svgHeight = spec.loop ? 190 : 112;

	return (
		<section
			aria-label={spec.heading}
			className="border-rule bg-surface-inset my-8 rounded-2xl border p-5 sm:p-6"
		>
			<div className="min-w-0">
				<p className="text-h3 text-text max-w-none font-bold">
					{spec.heading}
				</p>
				<p className="text-text-secondary mt-1.5 max-w-none text-sm leading-relaxed">
					{spec.subtitle}
				</p>
			</div>

			<div className="mt-4 flex flex-wrap items-center gap-2">
				<button
					type="button"
					onClick={() => startAutoPlay("a")}
					className={cn(
						"u-meta inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 transition-colors duration-200",
						mode === "a" || mode === null
							? "bg-accent-fill text-on-accent hover:opacity-90"
							: "border-rule-strong bg-surface text-text hover:border-accent border",
					)}
				>
					<Play aria-hidden size={13} strokeWidth={1.75} />
					{spec.modeA.label}
				</button>
				<button
					type="button"
					onClick={() => startAutoPlay("b")}
					className={cn(
						"u-meta inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 transition-colors duration-200",
						mode === "b"
							? "bg-accent-fill text-on-accent hover:opacity-90"
							: "border-rule-strong bg-surface text-text hover:border-accent border",
					)}
				>
					<Play aria-hidden size={13} strokeWidth={1.75} />
					{spec.modeB.label}
				</button>
				{currentStep ? (
					<button
						type="button"
						onClick={reset}
						className="u-label text-text-dim hover:text-text inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-2 transition-colors duration-200"
					>
						<RotateCcw aria-hidden size={12} strokeWidth={1.75} />
						{ui.reset}
					</button>
				) : null}
			</div>

			{/* SVG Flowchart */}
			<div className="border-rule bg-surface mt-4 overflow-x-auto rounded-xl border p-4">
				<svg
					viewBox={`0 0 640 ${svgHeight}`}
					className="h-auto w-full min-w-[520px] select-none"
					role="img"
					aria-label={spec.heading}
				>
					<defs>
						<marker
							id={mutedArrowId}
							viewBox="0 0 10 10"
							refX="8"
							refY="5"
							markerWidth="6"
							markerHeight="6"
							orient="auto-start-reverse"
						>
							<path
								d="M 0 1 L 10 5 L 0 9 z"
								fill="var(--color-rule-strong)"
							/>
						</marker>
						<marker
							id={accentArrowId}
							viewBox="0 0 10 10"
							refX="8"
							refY="5"
							markerWidth="6"
							markerHeight="6"
							orient="auto-start-reverse"
						>
							<path d="M 0 1 L 10 5 L 0 9 z" fill="var(--color-accent)" />
						</marker>
					</defs>

					{/* Forward arrows */}
					{ARROWS.map((arrow, idx) => {
						const isLit = activeArrows.has(idx);
						const isDimmed =
							dimmed.has(idx as NodeIndex) ||
							dimmed.has((idx + 1) as NodeIndex);
						return (
							<line
								key={idx}
								x1={arrow.x1}
								y1="56"
								x2={arrow.x2}
								y2="56"
								stroke={
									isLit ? "var(--color-accent)" : "var(--color-rule-strong)"
								}
								strokeWidth="1.75"
								strokeDasharray={isDimmed ? "4 4" : undefined}
								opacity={isDimmed ? 0.3 : 1}
								markerEnd={
									isLit ? `url(#${accentArrowId})` : `url(#${mutedArrowId})`
								}
							/>
						);
					})}

					{/* Optional return loop arrow */}
					{spec.loop ? (() => {
						const fromX = NODE_LAYOUT[spec.loop.from].cx;
						const toX = NODE_LAYOUT[spec.loop.to].cx;
						const midX = (fromX + toX) / 2;
						const dir = fromX > toX ? -1 : 1;
						const r = 14;
						const pathD = `M ${fromX} 88 L ${fromX} 146 Q ${fromX} 160 ${fromX + dir * r} 160 L ${toX - dir * r} 160 Q ${toX} 160 ${toX} 146 L ${toX} 92`;
						return (
							<>
								<path
									d={pathD}
									fill="none"
									stroke={
										showLoop
											? "var(--color-accent)"
											: "var(--color-rule-strong)"
									}
									strokeWidth={showLoop ? "2.25" : "1.5"}
									strokeDasharray="6 4"
									opacity={loopDimmed ? 0.2 : showLoop ? 1 : 0.6}
									markerEnd={
										showLoop
											? `url(#${accentArrowId})`
											: `url(#${mutedArrowId})`
									}
								/>
								<text
									x={midX}
									y="177"
									textAnchor="middle"
									className="font-mono text-[11px]"
									fill={
										showLoop
											? "var(--color-accent)"
											: "var(--color-text-dim)"
									}
									opacity={loopDimmed ? 0.25 : 1}
								>
									{spec.loop.label}
								</text>
							</>
						);
					})() : null}

					{/* 4 Nodes */}
					{NODE_LAYOUT.map((box, idx) => {
						const nodeIdx = idx as NodeIndex;
						const isActive = activeNode === nodeIdx;
						const isDimmed = dimmed.has(nodeIdx);
						const subtitle = currentStep
							? currentStep.nodeSubtitles[nodeIdx]
							: spec.idleSubtitles[nodeIdx];
						return (
							<g key={nodeIdx} opacity={isDimmed ? 0.25 : 1}>
								<rect
									x={box.x}
									y="28"
									width={box.width}
									height="56"
									rx="10"
									fill={
										isActive && currentStep
											? "var(--color-surface-raised)"
											: "var(--color-surface-inset)"
									}
									stroke={
										isActive
											? "var(--color-accent)"
											: "var(--color-rule)"
									}
									strokeWidth={isActive ? "2" : "1.25"}
									strokeDasharray={isDimmed ? "4 4" : undefined}
								/>
								<text
									x={box.cx}
									y="53"
									textAnchor="middle"
									className="font-mono text-[12px]"
									fill="var(--color-text)"
								>
									{spec.nodes[nodeIdx]}
								</text>
								<text
									x={box.cx}
									y="71"
									textAnchor="middle"
									className="font-mono text-[10px]"
									fill={
										isActive && currentStep
											? "var(--color-accent)"
											: "var(--color-text-dim)"
									}
								>
									{subtitle}
								</text>
							</g>
						);
					})}
				</svg>
			</div>

			{/* Caption + manual step controls */}
			<div className="border-rule bg-surface mt-3 rounded-xl border p-4">
				<m.p
					key={currentStep ? `${mode}-${currentStep.id}` : "idle"}
					initial={{ opacity: 0, y: 3 }}
					animate={{ opacity: 1, y: 0 }}
					transition={INTERACTION_TRANSITION}
					className="text-text max-w-none text-sm leading-relaxed"
				>
					{currentStep ? currentStep.caption : spec.idleCaption}
				</m.p>

				{currentStep && activeSteps ? (
					<div className="border-rule mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-3">
						<span className="font-mono text-xs text-text-dim tabular-nums">
							{ui.stepOf(stepIdx + 1, activeSteps.length)}
						</span>

						<div className="flex items-center gap-1.5">
							<button
								type="button"
								onClick={() => goToStep(stepIdx - 1)}
								disabled={stepIdx <= 0}
								className="u-label border-rule-strong bg-surface-inset text-text hover:border-accent disabled:opacity-40 inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1.5 transition-colors duration-200 disabled:cursor-not-allowed"
							>
								<ChevronLeft aria-hidden size={13} strokeWidth={1.75} />
								{ui.prev}
							</button>
							<button
								type="button"
								onClick={() => goToStep(stepIdx + 1)}
								disabled={stepIdx >= activeSteps.length - 1}
								className="u-label border-rule-strong bg-surface-inset text-text hover:border-accent disabled:opacity-40 inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1.5 transition-colors duration-200 disabled:cursor-not-allowed"
							>
								{ui.next}
								<ChevronRight aria-hidden size={13} strokeWidth={1.75} />
							</button>
						</div>
					</div>
				) : null}
			</div>
		</section>
	);
}
