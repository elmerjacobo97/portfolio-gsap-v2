import type { Locale } from "@/shared/i18n/config";
import { t, type Localized } from "@/shared/i18n/t";

export type ResourceKind = "checklist" | "cheatsheet";

export type Resource = {
	slug: string;
	kind: ResourceKind;
	category: string | Localized;
	title: Localized;
	description: Localized;
	tags: readonly string[];
	/** Path under `public/`. */
	file: string;
	sizeKb: number;
	pages: number;
};

export function resourceCategory(resource: Resource, locale: Locale): string {
	return typeof resource.category === "string"
		? resource.category
		: t(resource.category, locale);
}

export const resources: readonly Resource[] = [
	{
		slug: "ai-code-review-checklist",
		kind: "checklist",
		category: { es: "Seguridad e IA", en: "Security & AI" },
		title: {
			es: "Auditar código hecho con IA: checklist",
			en: "Auditing AI-generated code: checklist",
		},
		description: {
			es: "Checklist agnóstica de stack para revisar código generado por IA antes de producción: secretos, permisos e IDOR, base de datos, webhooks, tests y un prompt de auditoría.",
			en: "Stack-agnostic pre-production checklist for reviewing AI-generated code: secrets, auth and IDOR, database queries, webhooks, tests, and a ready-to-use audit prompt.",
		},
		tags: ["Security", "Code review", "AI Agents", "Checklist"],
		file: "/resources/ai-code-review-checklist.pdf",
		sizeKb: 260,
		pages: 2,
	},
	{
		slug: "production-launch-checklist",
		kind: "checklist",
		category: { es: "Producción", en: "Production" },
		title: {
			es: "Antes de salir a producción: checklist",
			en: "Before going to production: checklist",
		},
		description: {
			es: "Qué comprobar antes de abrir un sitio, API o app al público: DNS y HTTPS, secretos, backups probados, seguridad, pagos en modo live, alertas, SEO y plan de rollback.",
			en: "What to verify before opening a website, API, or app to users: DNS and HTTPS, secrets, tested backups, security, live payments, alerts, SEO, and rollback plan.",
		},
		tags: ["Production", "Backups", "Security", "Checklist"],
		file: "/resources/production-launch-checklist.pdf",
		sizeKb: 222,
		pages: 2,
	},
	{
		slug: "claude-code-cheatsheet",
		kind: "cheatsheet",
		category: "Claude Code",
		title: {
			es: "Claude Code: guía de comandos",
			en: "Claude Code: command cheatsheet",
		},
		description: {
			es: "Referencia rápida con slash commands, atajos de teclado, modos de permisos, skills, hooks y MCP para trabajar con Claude Code desde la terminal.",
			en: "Quick reference with slash commands, keyboard shortcuts, permission modes, skills, hooks, and MCP for working with Claude Code from the terminal.",
		},
		tags: ["CLI", "Slash commands", "Skills", "MCP"],
		file: "/resources/claude-code-cheatsheet.pdf",
		sizeKb: 283,
		pages: 2,
	},
	{
		slug: "opencode-cheatsheet",
		kind: "cheatsheet",
		category: "OpenCode",
		title: {
			es: "OpenCode: guía de comandos",
			en: "OpenCode: command cheatsheet",
		},
		description: {
			es: "Referencia rápida con slash commands, atajos del prompt, agentes y permisos, configuración y flujo recomendado para trabajar con OpenCode desde la terminal.",
			en: "Quick reference with slash commands, prompt shortcuts, agents and permissions, configuration, and a recommended workflow for working with OpenCode from the terminal.",
		},
		tags: ["CLI", "Slash commands", "Agents", "Config"],
		file: "/resources/opencode-cheatsheet.pdf",
		sizeKb: 275,
		pages: 2,
	},
	{
		slug: "laravel-13-cheatsheet",
		kind: "cheatsheet",
		category: "Laravel",
		title: {
			es: "Laravel 13: guía rápida",
			en: "Laravel 13: cheatsheet",
		},
		description: {
			es: "Referencia rápida con comandos Artisan, rutas, Eloquent, validación, colas y testing para trabajar con Laravel 13.",
			en: "Quick reference with Artisan commands, routing, Eloquent, validation, queues, and testing for working with Laravel 13.",
		},
		tags: ["PHP", "Artisan", "Eloquent", "Testing"],
		file: "/resources/laravel-13-cheatsheet.pdf",
		sizeKb: 278,
		pages: 2,
	},
	{
		slug: "react-19-cheatsheet",
		kind: "cheatsheet",
		category: "React",
		title: {
			es: "React 19.3: guía rápida",
			en: "React 19.3: cheatsheet",
		},
		description: {
			es: "Referencia rápida con hooks, Actions y formularios, Suspense, rendimiento, View Transitions y demás novedades de React 19.3.",
			en: "Quick reference with hooks, Actions and forms, Suspense, performance, View Transitions, and the rest of what is new in React 19.3.",
		},
		tags: ["Hooks", "Actions", "Suspense", "View Transitions"],
		file: "/resources/react-19-cheatsheet.pdf",
		sizeKb: 295,
		pages: 2,
	},
	{
		slug: "nextjs-16-cheatsheet",
		kind: "cheatsheet",
		category: "Next.js",
		title: {
			es: "Next.js 16.5: guía rápida",
			en: "Next.js 16.5: cheatsheet",
		},
		description: {
			es: "Referencia rápida del App Router con Cache Components, Server Actions, Proxy, configuración y lo nuevo de Next.js 16.5.",
			en: "Quick App Router reference with Cache Components, Server Actions, Proxy, configuration, and what is new in Next.js 16.5.",
		},
		tags: ["App Router", "Cache Components", "Server Actions", "Turbopack"],
		file: "/resources/nextjs-16-cheatsheet.pdf",
		sizeKb: 303,
		pages: 2,
	},
	{
		slug: "tailwind-4-cheatsheet",
		kind: "cheatsheet",
		category: "Tailwind CSS",
		title: {
			es: "Tailwind CSS 4.3: guía rápida",
			en: "Tailwind CSS 4.3: cheatsheet",
		},
		description: {
			es: "Referencia rápida con instalación, utilidades, variantes, responsive, tema en CSS, migración desde v3 y lo nuevo de Tailwind CSS 4.3.",
			en: "Quick reference with setup, utilities, variants, responsive design, CSS theming, migration from v3, and what is new in Tailwind CSS 4.3.",
		},
		tags: ["Utilities", "Responsive", "Theme", "v4"],
		file: "/resources/tailwind-4-cheatsheet.pdf",
		sizeKb: 319,
		pages: 2,
	},
	{
		slug: "typescript-7-cheatsheet",
		kind: "cheatsheet",
		category: "TypeScript",
		title: {
			es: "TypeScript 7.0: guía rápida",
			en: "TypeScript 7.0: cheatsheet",
		},
		description: {
			es: "Referencia rápida con tipos, narrowing, genéricos, utility types, tsconfig, migración desde 5.x y lo nuevo de TypeScript 7.0.",
			en: "Quick reference with types, narrowing, generics, utility types, tsconfig, migration from 5.x, and what is new in TypeScript 7.0.",
		},
		tags: ["Types", "Generics", "tsconfig", "Utility types"],
		file: "/resources/typescript-7-cheatsheet.pdf",
		sizeKb: 302,
		pages: 2,
	},
	{
		slug: "cmac-cheatsheet",
		kind: "cheatsheet",
		category: "cmac",
		title: {
			es: "cmac: libera espacio en tu Mac",
			en: "cmac: free up space on your Mac",
		},
		description: {
			es: "Referencia rápida de cmac para ver qué llena el disco, limpiar con confirmación, desinstalar apps y deshacer cambios desde la terminal.",
			en: "Quick cmac reference to see what fills your disk, clean with confirmation, uninstall apps, and undo changes from the terminal.",
		},
		tags: ["macOS", "CLI", "Disk cleanup", "Open source"],
		file: "/resources/cmac-cheatsheet.pdf",
		sizeKb: 348,
		pages: 2,
	},
	{
		slug: "git-cheatsheet",
		kind: "cheatsheet",
		category: "Git",
		title: {
			es: "Git: cómo arreglar errores",
			en: "Git: how to fix mistakes",
		},
		description: {
			es: "Lo de cada día y qué hacer cuando algo sale mal: deshacer, recuperar commits, conflictos, claves subidas y push rechazado.",
			en: "Everyday commands and what to do when things go wrong: undoing, recovering commits, conflicts, leaked keys, and rejected pushes.",
		},
		tags: ["Git", "CLI", "Cheatsheet"],
		file: "/resources/git-cheatsheet.pdf",
		sizeKb: 294,
		pages: 2,
	},
	{
		slug: "docker-cheatsheet",
		kind: "cheatsheet",
		category: "Docker",
		title: {
			es: "Docker: guía de comandos",
			en: "Docker: command cheatsheet",
		},
		description: {
			es: "Referencia rápida con contenedores, imágenes, Dockerfile en varias etapas, Compose, limpieza de espacio y los errores más comunes.",
			en: "Quick reference with containers, images, multi-stage Dockerfiles, Compose, disk cleanup, and the most common errors.",
		},
		tags: ["Docker", "Compose", "Dockerfile", "CLI"],
		file: "/resources/docker-cheatsheet.pdf",
		sizeKb: 309,
		pages: 2,
	},
	{
		slug: "flutter-3-cheatsheet",
		kind: "cheatsheet",
		category: "Flutter",
		title: {
			es: "Flutter 3.50: guía rápida",
			en: "Flutter 3.50: cheatsheet",
		},
		description: {
			es: "Referencia rápida con comandos de la CLI, atajos de flutter run, dependencias, builds multiplataforma, testing, Widget Previews y lo nuevo de Flutter 3.50.",
			en: "Quick reference with CLI commands, flutter run shortcuts, dependencies, multi-platform builds, testing, Widget Previews, and what is new in Flutter 3.50.",
		},
		tags: ["Dart", "CLI", "Widget Previews", "Wasm"],
		file: "/resources/flutter-3-cheatsheet.pdf",
		sizeKb: 329,
		pages: 2,
	},
];
