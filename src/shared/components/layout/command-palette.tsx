"use client";

import {
	ArrowUpRight,
	BookOpen,
	Compass,
	Copy,
	FileText,
	FolderKanban,
	Globe,
	MessageCircle,
	Search,
	SunMoon,
	X,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { toast } from "sonner";

import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionary";
import { gsap, ScrollSmoother } from "@/shared/lib/gsap";
import { DUR, EASE, REDUCED } from "@/shared/lib/motion";
import { site } from "@/shared/lib/site";
import { normalizeText } from "@/shared/lib/text";
import { useScrollSmootherDialog } from "@/shared/lib/use-scroll-smoother-dialog";

const OPEN_EVENT = "portfolio:command-palette";

export function openCommandPalette() {
	if (typeof window === "undefined") return;
	window.dispatchEvent(new Event(OPEN_EVENT));
}

export type CommandGroup =
	| "actions"
	| "navigation"
	| "resources"
	| "blog"
	| "projects";

export type CommandPaletteItem = {
	id: string;
	group: CommandGroup;
	title: string;
	subtitle?: string;
	keywords?: string;
	href?: string;
	external?: boolean;
	action?: "toggle-theme" | "switch-locale" | "copy-email";
};

const ICON_PROPS = {
	"aria-hidden": true,
	size: 15,
	strokeWidth: 1.5,
	strokeLinecap: "square",
	strokeLinejoin: "miter",
} as const;

const GROUP_ORDER: readonly CommandGroup[] = [
	"actions",
	"navigation",
	"resources",
	"blog",
	"projects",
];

function ItemIcon({ item }: { item: CommandPaletteItem }) {
	if (item.action === "toggle-theme") return <SunMoon {...ICON_PROPS} />;
	if (item.action === "switch-locale") return <Globe {...ICON_PROPS} />;
	if (item.action === "copy-email") return <Copy {...ICON_PROPS} />;
	if (item.group === "actions") return <MessageCircle {...ICON_PROPS} />;
	if (item.group === "navigation") return <Compass {...ICON_PROPS} />;
	if (item.group === "resources") return <BookOpen {...ICON_PROPS} />;
	if (item.group === "blog") return <FileText {...ICON_PROPS} />;
	return <FolderKanban {...ICON_PROPS} />;
}

export function CommandPalette({
	locale,
	items,
	dict,
	whatsappHref,
}: {
	locale: Locale;
	items: readonly CommandPaletteItem[];
	dict: Dictionary["commandPalette"];
	whatsappHref: string;
}) {
	const router = useRouter();
	const pathname = usePathname();
	const { resolvedTheme, setTheme } = useTheme();
	const listboxId = useId();
	const dialogRef = useRef<HTMLDialogElement>(null);
	const inputRef = useRef<HTMLInputElement>(null);
	const listRef = useRef<HTMLDivElement>(null);

	const [open, setOpen] = useState(false);
	const [query, setQuery] = useState("");
	const [activeIndex, setActiveIndex] = useState(0);

	useScrollSmootherDialog(open, dialogRef);

	const allItems = useMemo<CommandPaletteItem[]>(() => {
		const quickActions: CommandPaletteItem[] = [
			{
				id: "action-theme",
				group: "actions",
				title: dict.actions.toggleTheme,
				keywords: "dark light mode tema claro oscuro",
				action: "toggle-theme",
			},
			{
				id: "action-locale",
				group: "actions",
				title: dict.actions.switchLocale,
				keywords: "language idioma english spanish es en",
				action: "switch-locale",
			},
			{
				id: "action-whatsapp",
				group: "actions",
				title: dict.actions.whatsapp,
				subtitle: site.phone,
				keywords: "whatsapp chat mensaje message contacto contact",
				href: whatsappHref,
				external: true,
			},
			{
				id: "action-email",
				group: "actions",
				title: dict.actions.copyEmail,
				subtitle: site.email,
				keywords: "email correo mail copiar copy",
				action: "copy-email",
			},
		];

		return [...quickActions, ...items];
	}, [dict.actions, items, whatsappHref]);

	const filtered = useMemo(() => {
		const needle = normalizeText(query.trim());
		if (!needle) return allItems;

		const tokens = needle.split(/\s+/).filter(Boolean);
		return allItems.filter((item) => {
			const haystack = normalizeText(
				[item.title, item.subtitle, item.keywords, dict.groups[item.group]]
					.filter(Boolean)
					.join(" "),
			);
			return tokens.every((token) => haystack.includes(token));
		});
	}, [allItems, dict.groups, query]);

	const grouped = useMemo(() => {
		const map = new Map<CommandGroup, Array<{ item: CommandPaletteItem; flatIndex: number }>>();
		filtered.forEach((item, flatIndex) => {
			const list = map.get(item.group) ?? [];
			list.push({ item, flatIndex });
			map.set(item.group, list);
		});
		return GROUP_ORDER.flatMap((group) => {
			const entries = map.get(group);
			return entries?.length ? [{ group, entries }] : [];
		});
	}, [filtered]);

	const clampedActiveIndex =
		filtered.length === 0 ? -1 : Math.min(activeIndex, filtered.length - 1);

	useEffect(() => {
		const onKeyDown = (event: KeyboardEvent) => {
			if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
				event.preventDefault();
				setOpen((prev) => {
					if (prev) {
						dialogRef.current?.close();
						return false;
					}
					setQuery("");
					setActiveIndex(0);
					return true;
				});
			}
		};

		const onOpenEvent = () => {
			setQuery("");
			setActiveIndex(0);
			setOpen(true);
		};

		window.addEventListener("keydown", onKeyDown);
		window.addEventListener(OPEN_EVENT, onOpenEvent);
		return () => {
			window.removeEventListener("keydown", onKeyDown);
			window.removeEventListener(OPEN_EVENT, onOpenEvent);
		};
	}, []);

	useEffect(() => {
		if (!open) return;
		requestAnimationFrame(() => inputRef.current?.focus());
	}, [open]);

	useEffect(() => {
		if (!open || clampedActiveIndex < 0) return;
		const activeEl = listRef.current?.querySelector<HTMLElement>(
			`[data-palette-index="${clampedActiveIndex}"]`,
		);
		activeEl?.scrollIntoView({ block: "nearest" });
	}, [clampedActiveIndex, open]);

	function closeDialog() {
		dialogRef.current?.close();
		setOpen(false);
	}

	function navigateInternal(href: string) {
		const reduced = window.matchMedia(REDUCED).matches;
		const url = new URL(href, window.location.origin);
		const sameDocument =
			url.pathname === window.location.pathname &&
			url.search === window.location.search;

		if (sameDocument) {
			const hash = url.hash.slice(1);
			requestAnimationFrame(() => {
				const target = hash ? document.getElementById(hash) : null;
				const smoother = ScrollSmoother.get();
				window.history.replaceState(
					window.history.state,
					"",
					`${url.pathname}${url.search}${url.hash}`,
				);
				if (smoother) {
					smoother.scrollTo(target ?? 0, !reduced, target ? "top top" : undefined);
				} else if (target) {
					target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
				} else {
					window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
				}
			});
			return;
		}

		if (reduced) {
			router.push(href);
			return;
		}

		requestAnimationFrame(() => {
			ScrollSmoother.get()?.paused(true);
			gsap.to(".curtain", {
				scaleY: 1,
				transformOrigin: "bottom",
				duration: DUR.base,
				ease: EASE.cut,
				overwrite: "auto",
				onComplete: () => router.push(href),
			});
		});
	}

	async function execute(item: CommandPaletteItem) {
		closeDialog();

		if (item.action === "toggle-theme") {
			setTheme(resolvedTheme === "light" ? "dark" : "light");
			return;
		}

		if (item.action === "switch-locale") {
			const nextLocale: Locale = locale === "es" ? "en" : "es";
			const segments = pathname.split("/");
			segments[1] = nextLocale;
			navigateInternal(segments.join("/") || `/${nextLocale}`);
			return;
		}

		if (item.action === "copy-email") {
			try {
				await navigator.clipboard.writeText(site.email);
				toast.success(dict.actions.emailCopied, {
					id: "palette-copy-email",
					description: site.email,
					duration: 1800,
				});
			} catch {
				toast.error(site.email, { id: "palette-copy-email", duration: 2200 });
			}
			return;
		}

		if (!item.href) return;

		if (item.external) {
			window.open(item.href, "_blank", "noopener,noreferrer");
			return;
		}

		navigateInternal(item.href);
	}

	function handleInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
		if (event.key === "ArrowDown") {
			event.preventDefault();
			if (filtered.length > 0) {
				setActiveIndex((prev) => (prev + 1) % filtered.length);
			}
		} else if (event.key === "ArrowUp") {
			event.preventDefault();
			if (filtered.length > 0) {
				setActiveIndex(
					(prev) => (prev - 1 + filtered.length) % filtered.length,
				);
			}
		} else if (event.key === "Enter") {
			event.preventDefault();
			const selected = filtered[clampedActiveIndex];
			if (selected) void execute(selected);
		}
	}

	if (!open) return null;

	const activeOptionId =
		clampedActiveIndex >= 0
			? `${listboxId}-opt-${clampedActiveIndex}`
			: undefined;

	return (
		<dialog
			ref={dialogRef}
			{...({ closedby: "any" } as Record<string, string>)}
			aria-label={dict.label}
			onClose={() => setOpen(false)}
			onClick={(event) => {
				if ("closedBy" in HTMLDialogElement.prototype) return;
				const dialog = dialogRef.current;
				if (!dialog || event.target !== dialog) return;
				const rect = dialog.getBoundingClientRect();
				const inside =
					rect.top <= event.clientY &&
					event.clientY <= rect.bottom &&
					rect.left <= event.clientX &&
					event.clientX <= rect.right;
				if (!inside) dialog.close();
			}}
			className="bg-canvas border-rule-strong text-text backdrop:bg-scrim/80 backdrop:backdrop-blur-md fixed inset-0 z-[70] mx-auto mt-[10dvh] mb-auto max-h-[78dvh] w-[min(42rem,94vw)] max-w-none flex-col border p-0 open:flex"
		>
			<div className="border-rule bg-surface-inset flex items-center gap-3 border-b px-4 py-3">
				<Search {...ICON_PROPS} size={17} className="text-accent shrink-0" />
				<input
					ref={inputRef}
					type="text"
					role="combobox"
					aria-expanded={true}
					aria-controls={listboxId}
					aria-activedescendant={activeOptionId}
					aria-autocomplete="list"
					value={query}
					onChange={(event) => {
						setQuery(event.target.value);
						setActiveIndex(0);
					}}
					onKeyDown={handleInputKeyDown}
					placeholder={dict.placeholder}
					className="text-body text-text placeholder:text-text-dim min-h-10 min-w-0 flex-1 bg-transparent outline-none"
				/>
				<button
					type="button"
					onClick={closeDialog}
					aria-label={dict.close}
					className="text-text-dim hover:text-accent inline-flex min-h-9 min-w-9 shrink-0 items-center justify-center transition-colors duration-200"
				>
					<X {...ICON_PROPS} size={16} />
				</button>
			</div>

			<div
				ref={listRef}
				id={listboxId}
				role="listbox"
				aria-label={dict.label}
				className="min-h-0 flex-1 overflow-y-auto py-2"
			>
				{grouped.length === 0 ? (
					<p className="text-body text-text-dim px-5 py-10 text-center">
						{dict.empty}
					</p>
				) : (
					grouped.map(({ group, entries }) => (
						<div key={group} className="py-2">
							<p className="u-label text-text-dim px-5 pb-2">
								{dict.groups[group]}
							</p>
							<ul>
								{entries.map(({ item, flatIndex }) => {
									const isActive = flatIndex === clampedActiveIndex;
									return (
										<li
											key={item.id}
											id={`${listboxId}-opt-${flatIndex}`}
											role="option"
											aria-selected={isActive}
											data-palette-index={flatIndex}
										>
											<button
												type="button"
												onMouseEnter={() => setActiveIndex(flatIndex)}
												onClick={() => void execute(item)}
												className={`flex w-full items-center justify-between gap-4 border-l-2 px-5 py-2.5 text-left transition-colors duration-150 ${
													isActive
														? "bg-surface-raised border-accent text-text"
														: "border-transparent text-text-secondary hover:bg-surface-inset"
												}`}
											>
												<span className="flex min-w-0 items-center gap-3">
													<span
														className={
															isActive ? "text-accent shrink-0" : "text-text-dim shrink-0"
														}
													>
														<ItemIcon item={item} />
													</span>
													<span className="min-w-0">
														<span className="text-body block truncate">
															{item.title}
														</span>
														{item.subtitle ? (
															<span className="u-label text-text-dim mt-0.5 block truncate">
																{item.subtitle}
															</span>
														) : null}
													</span>
												</span>
												{item.external ? (
													<ArrowUpRight
														{...ICON_PROPS}
														size={14}
														className="text-text-dim shrink-0"
													/>
												) : null}
											</button>
										</li>
									);
								})}
							</ul>
						</div>
					))
				)}
			</div>

			<div className="border-rule bg-surface-inset u-label text-text-dim flex flex-wrap items-center justify-between gap-4 border-t px-5 py-3">
				<div className="flex items-center gap-4">
					<span className="inline-flex items-center gap-1.5">
						<kbd className="border-rule-strong bg-surface-raised text-text border px-1.5 py-0.5 font-mono">
							↑↓
						</kbd>
						{dict.hintNavigate}
					</span>
					<span className="inline-flex items-center gap-1.5">
						<kbd className="border-rule-strong bg-surface-raised text-text border px-1.5 py-0.5 font-mono">
							↵
						</kbd>
						{dict.hintSelect}
					</span>
				</div>
				<span className="inline-flex items-center gap-1.5">
					<kbd className="border-rule-strong bg-surface-raised text-text border px-1.5 py-0.5 font-mono">
						ESC
					</kbd>
					{dict.hintClose}
				</span>
			</div>
		</dialog>
	);
}
