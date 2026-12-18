"use client";

import { useEffect, useRef, useState } from "react";
import { m } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, RotateCcw } from "lucide-react";

import type { Locale } from "@/shared/i18n/config";
import { cn } from "@/shared/lib/cn";
import { INTERACTION_TRANSITION } from "@/shared/lib/motion";

type FlowMode = "effect" | "derived";
type FlowStage = "idle" | "e1" | "e2" | "e3" | "e4" | "d1" | "d2";

const MODE_STAGES: Record<FlowMode, readonly FlowStage[]> = {
	effect: ["e1", "e2", "e3", "e4"],
	derived: ["d1", "d2"],
};

const STEP_DELAY_MS = 2600;

type Copy = {
	heading: string;
	subtitle: string;
	playEffect: string;
	playDerived: string;
	resetBtn: string;
	prevBtn: string;
	nextBtn: string;
	stepOf: (current: number, total: number) => string;
	nodes: {
		prop: string;
		render: string;
		dom: string;
		effect: string;
	};
	domText: {
		idle: string;
		stale: string;
		synced: string;
	};
	loopLabel: string;
	captions: Record<FlowStage, string>;
};

const COPY: Record<Locale, Copy> = {
	es: {
		heading: "Por qué useEffect hace dos renders",
		subtitle:
			"Agrega un ítem al carrito y mira qué cambia entre actualizar el total con un Effect o calcularlo en el render.",
		playEffect: "Con useEffect (2 renders)",
		playDerived: "Derivado (1 render)",
		resetBtn: "Reiniciar",
		prevBtn: "Anterior",
		nextBtn: "Siguiente",
		stepOf: (current, total) => `Paso ${current} / ${total}`,
		nodes: {
			prop: "props.items",
			render: "Render Cart()",
			dom: "Paint (DOM)",
			effect: "useEffect",
		},
		domText: {
			idle: "1 ítem · $120",
			stale: "2 ítems · $120 (!)",
			synced: "2 ítems · $165",
		},
		loopLabel: "setTotal() → 2º render",
		captions: {
			idle: "Elige una opción para ver qué hace React cuando llega un ítem nuevo.",
			e1: "Render #1: items ya tiene [120, 45], pero state.total sigue en $120.",
			e2: "Paint #1: la pantalla muestra 2 ítems, pero el total sigue en $120.",
			e3: "Después de pintar, corre useEffect, llama a setTotal(165) y dispara otro render.",
			e4: "Render #2 y Paint #2: ahora la pantalla muestra $165, pero React tuvo que renderizar y pintar dos veces.",
			d1: "Render #1: total se calcula en el mismo render y vale 165 desde el principio.",
			d2: "Paint #1: la pantalla muestra 2 ítems y $165 al primer intento, sin necesitar un segundo render.",
		},
	},
	en: {
		heading: "Why useEffect runs a second render",
		subtitle:
			"Add an item to the cart and see the difference between syncing total in an Effect or calculating it during render.",
		playEffect: "With useEffect (2 renders)",
		playDerived: "Derived (1 render)",
		resetBtn: "Reset",
		prevBtn: "Previous",
		nextBtn: "Next",
		stepOf: (current, total) => `Step ${current} / ${total}`,
		nodes: {
			prop: "props.items",
			render: "Render Cart()",
			dom: "Paint (DOM)",
			effect: "useEffect",
		},
		domText: {
			idle: "1 item · $120",
			stale: "2 items · $120 (!)",
			synced: "2 items · $165",
		},
		loopLabel: "setTotal() → 2nd render",
		captions: {
			idle: "Pick a mode to see what React does when a new item arrives.",
			e1: "Render #1: items is now [120, 45], but state.total is still $120.",
			e2: "Paint #1: the screen shows 2 items, while the total is still $120.",
			e3: "After painting, useEffect runs, calls setTotal(165), and triggers another render.",
			e4: "Render #2 and Paint #2: the screen now shows $165, after React rendered and painted twice.",
			d1: "Render #1: total is calculated right inside the render and equals 165 from the start.",
			d2: "Paint #1: the screen shows 2 items and $165 on the first pass, with no second render.",
		},
	},
};

export function UseEffectVisualizer({ locale }: { locale: Locale }) {
	const copy = COPY[locale];
	const [mode, setMode] = useState<FlowMode>("effect");
	const [stage, setStage] = useState<FlowStage>("idle");
	const timersRef = useRef<number[]>([]);

	function clearTimers() {
		for (const id of timersRef.current) window.clearTimeout(id);
		timersRef.current = [];
	}

	useEffect(() => clearTimers, []);

	function startAutoPlay(nextMode: FlowMode) {
		clearTimers();
		const sequence = MODE_STAGES[nextMode];
		setMode(nextMode);
		setStage(sequence[0]);

		sequence.slice(1).forEach((stepStage, idx) => {
			const id = window.setTimeout(() => {
				setStage(stepStage);
			}, (idx + 1) * STEP_DELAY_MS);
			timersRef.current.push(id);
		});
	}

	function reset() {
		clearTimers();
		setStage("idle");
	}

	const sequence = MODE_STAGES[mode];
	const currentStepIndex = sequence.indexOf(stage);

	function goToStep(index: number) {
		clearTimers();
		const clamped = Math.max(0, Math.min(sequence.length - 1, index));
		setStage(sequence[clamped]);
	}

	const activeNode =
		stage === "e1" || stage === "d1"
			? "render"
			: stage === "e2" || stage === "e4" || stage === "d2"
				? "dom"
				: stage === "e3"
					? "effect"
					: "prop";

	const isEffectRun =
		stage === "e1" || stage === "e2" || stage === "e3" || stage === "e4";
	const isDerivedRun = stage === "d1" || stage === "d2";
	const showLoop = stage === "e3" || stage === "e4";

	return (
		<section
			aria-label={copy.heading}
			className="border-rule bg-surface-inset my-8 rounded-2xl border p-5 sm:p-6"
		>
			<div className="min-w-0">
				<p className="text-h3 text-text max-w-none font-bold">
					{copy.heading}
				</p>
				<p className="text-text-secondary mt-1.5 max-w-none text-sm leading-relaxed">
					{copy.subtitle}
				</p>
			</div>

			<div className="mt-4 flex flex-wrap items-center gap-2">
				<button
					type="button"
					onClick={() => startAutoPlay("effect")}
					className={cn(
						"u-meta inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 transition-colors duration-200",
						isEffectRun || stage === "idle"
							? "bg-accent-fill text-on-accent hover:opacity-90"
							: "border-rule-strong bg-surface text-text hover:border-accent border",
					)}
				>
					<Play aria-hidden size={13} strokeWidth={1.75} />
					{copy.playEffect}
				</button>
				<button
					type="button"
					onClick={() => startAutoPlay("derived")}
					className={cn(
						"u-meta inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 transition-colors duration-200",
						isDerivedRun
							? "bg-accent-fill text-on-accent hover:opacity-90"
							: "border-rule-strong bg-surface text-text hover:border-accent border",
					)}
				>
					<Play aria-hidden size={13} strokeWidth={1.75} />
					{copy.playDerived}
				</button>
				{stage !== "idle" ? (
					<button
						type="button"
						onClick={reset}
						className="u-label text-text-dim hover:text-text inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-2 transition-colors duration-200"
					>
						<RotateCcw aria-hidden size={12} strokeWidth={1.75} />
						{copy.resetBtn}
					</button>
				) : null}
			</div>

			{/* SVG Flowchart */}
			<div className="border-rule bg-surface mt-4 overflow-x-auto rounded-xl border p-4">
				<svg
					viewBox="0 0 640 190"
					className="h-auto w-full min-w-[520px] select-none"
					role="img"
					aria-label={copy.heading}
				>
					<defs>
						<marker
							id="ue-arrow-muted"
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
							id="ue-arrow-accent"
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
					<line
						x1="138"
						y1="56"
						x2="176"
						y2="56"
						stroke={
							stage !== "idle"
								? "var(--color-accent)"
								: "var(--color-rule-strong)"
						}
						strokeWidth="1.75"
						markerEnd={
							stage !== "idle"
								? "url(#ue-arrow-accent)"
								: "url(#ue-arrow-muted)"
						}
					/>
					<line
						x1="312"
						y1="56"
						x2="350"
						y2="56"
						stroke={
							stage === "e2" ||
							stage === "e3" ||
							stage === "e4" ||
							stage === "d2"
								? "var(--color-accent)"
								: "var(--color-rule-strong)"
						}
						strokeWidth="1.75"
						markerEnd={
							stage === "e2" ||
							stage === "e3" ||
							stage === "e4" ||
							stage === "d2"
								? "url(#ue-arrow-accent)"
								: "url(#ue-arrow-muted)"
						}
					/>
					<line
						x1="482"
						y1="56"
						x2="516"
						y2="56"
						stroke={
							showLoop ? "var(--color-accent)" : "var(--color-rule-strong)"
						}
						strokeWidth="1.75"
						strokeDasharray={isDerivedRun ? "4 4" : undefined}
						opacity={isDerivedRun ? 0.3 : 1}
						markerEnd={
							showLoop ? "url(#ue-arrow-accent)" : "url(#ue-arrow-muted)"
						}
					/>

					{/* Return loop arrow: useEffect -> Render */}
					<path
						d="M 574 88 L 574 146 Q 574 160 560 160 L 260 160 Q 246 160 246 146 L 246 92"
						fill="none"
						stroke={
							showLoop ? "var(--color-accent)" : "var(--color-rule-strong)"
						}
						strokeWidth={showLoop ? "2.25" : "1.5"}
						strokeDasharray="6 4"
						opacity={isDerivedRun ? 0.2 : showLoop ? 1 : 0.6}
						markerEnd={
							showLoop ? "url(#ue-arrow-accent)" : "url(#ue-arrow-muted)"
						}
					/>
					<text
						x="410"
						y="177"
						textAnchor="middle"
						className="font-mono text-[11px]"
						fill={showLoop ? "var(--color-accent)" : "var(--color-text-dim)"}
						opacity={isDerivedRun ? 0.25 : 1}
					>
						{copy.loopLabel}
					</text>

					{/* Node 1: props.items */}
					<g>
						<rect
							x="16"
							y="28"
							width="120"
							height="56"
							rx="10"
							fill="var(--color-surface-inset)"
							stroke={
								activeNode === "prop"
									? "var(--color-accent)"
									: "var(--color-rule)"
							}
							strokeWidth={activeNode === "prop" ? "2" : "1.25"}
						/>
						<text
							x="76"
							y="53"
							textAnchor="middle"
							className="font-mono text-[12px]"
							fill="var(--color-text)"
						>
							{copy.nodes.prop}
						</text>
						<text
							x="76"
							y="71"
							textAnchor="middle"
							className="font-mono text-[10px]"
							fill="var(--color-text-dim)"
						>
							{stage === "idle" ? "[120]" : "[120, 45]"}
						</text>
					</g>

					{/* Node 2: Render */}
					<g>
						<rect
							x="180"
							y="28"
							width="130"
							height="56"
							rx="10"
							fill={
								activeNode === "render"
									? "var(--color-surface-raised)"
									: "var(--color-surface-inset)"
							}
							stroke={
								activeNode === "render"
									? "var(--color-accent)"
									: "var(--color-rule)"
							}
							strokeWidth={activeNode === "render" ? "2" : "1.25"}
						/>
						<text
							x="245"
							y="53"
							textAnchor="middle"
							className="font-mono text-[12px]"
							fill="var(--color-text)"
						>
							{copy.nodes.render}
						</text>
						<text
							x="245"
							y="71"
							textAnchor="middle"
							className="font-mono text-[10px]"
							fill={
								activeNode === "render"
									? "var(--color-accent)"
									: "var(--color-text-dim)"
							}
						>
							{stage === "e4"
								? "Render #2 ($165)"
								: stage === "e1" || stage === "e2" || stage === "e3"
									? "Render #1 ($120)"
									: stage === "d1" || stage === "d2"
										? "Render #1 ($165)"
										: "total = 120"}
						</text>
					</g>

					{/* Node 3: DOM Paint */}
					<g>
						<rect
							x="354"
							y="28"
							width="126"
							height="56"
							rx="10"
							fill={
								activeNode === "dom"
									? "var(--color-surface-raised)"
									: "var(--color-surface-inset)"
							}
							stroke={
								activeNode === "dom"
									? "var(--color-accent)"
									: "var(--color-rule)"
							}
							strokeWidth={activeNode === "dom" ? "2" : "1.25"}
						/>
						<text
							x="417"
							y="53"
							textAnchor="middle"
							className="font-mono text-[12px]"
							fill="var(--color-text)"
						>
							{copy.nodes.dom}
						</text>
						<text
							x="417"
							y="71"
							textAnchor="middle"
							className="font-mono text-[10px]"
							fill={
								stage === "e2" || stage === "e4" || stage === "d2"
									? "var(--color-accent)"
									: "var(--color-text-dim)"
							}
						>
							{stage === "e2" || stage === "e3"
								? copy.domText.stale
								: stage === "e4" || stage === "d2"
									? copy.domText.synced
									: copy.domText.idle}
						</text>
					</g>

					{/* Node 4: useEffect */}
					<g opacity={isDerivedRun ? 0.25 : 1}>
						<rect
							x="520"
							y="28"
							width="106"
							height="56"
							rx="10"
							fill={
								activeNode === "effect"
									? "var(--color-surface-raised)"
									: "var(--color-surface-inset)"
							}
							stroke={
								activeNode === "effect"
									? "var(--color-accent)"
									: "var(--color-rule)"
							}
							strokeWidth={activeNode === "effect" ? "2" : "1.25"}
							strokeDasharray={isDerivedRun ? "4 4" : undefined}
						/>
						<text
							x="573"
							y="53"
							textAnchor="middle"
							className="font-mono text-[12px]"
							fill="var(--color-text)"
						>
							{copy.nodes.effect}
						</text>
						<text
							x="573"
							y="71"
							textAnchor="middle"
							className="font-mono text-[10px]"
							fill={
								activeNode === "effect"
									? "var(--color-accent)"
									: "var(--color-text-dim)"
							}
						>
							{isDerivedRun ? "—" : "setTotal(165)"}
						</text>
					</g>
				</svg>
			</div>

			{/* Caption + manual step controls */}
			<div className="border-rule bg-surface mt-3 rounded-xl border p-4">
				<m.p
					key={stage}
					initial={{ opacity: 0, y: 3 }}
					animate={{ opacity: 1, y: 0 }}
					transition={INTERACTION_TRANSITION}
					className="text-text max-w-none text-sm leading-relaxed"
				>
					{copy.captions[stage]}
				</m.p>

				{stage !== "idle" ? (
					<div className="border-rule mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-3">
						<span className="font-mono text-xs text-text-dim tabular-nums">
							{copy.stepOf(currentStepIndex + 1, sequence.length)}
						</span>

						<div className="flex items-center gap-1.5">
							<button
								type="button"
								onClick={() => goToStep(currentStepIndex - 1)}
								disabled={currentStepIndex <= 0}
								className="u-label border-rule-strong bg-surface-inset text-text hover:border-accent disabled:opacity-40 inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1.5 transition-colors duration-200 disabled:cursor-not-allowed"
							>
								<ChevronLeft aria-hidden size={13} strokeWidth={1.75} />
								{copy.prevBtn}
							</button>
							<button
								type="button"
								onClick={() => goToStep(currentStepIndex + 1)}
								disabled={currentStepIndex >= sequence.length - 1}
								className="u-label border-rule-strong bg-surface-inset text-text hover:border-accent disabled:opacity-40 inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1.5 transition-colors duration-200 disabled:cursor-not-allowed"
							>
								{copy.nextBtn}
								<ChevronRight aria-hidden size={13} strokeWidth={1.75} />
							</button>
						</div>
					</div>
				) : null}
			</div>
		</section>
	);
}
