import type { Localized } from "@/shared/i18n/t";

export type ServicePhase = {
	label: Localized;
	weekRange: Localized;
	detail: Localized;
	start: number;
	span: number;
};

export type Service = {
	code: string;
	/** Maps 1:1 to `contact.form.scopeOptions` index. */
	scopeIndex: number;
	title: Localized;
	pitch: Localized;
	deliverables: Localized<readonly string[]>;
	timeline: {
		duration: Localized;
		totalWeeks: number;
		phases: readonly ServicePhase[];
	};
};

export const services: readonly Service[] = [
	{
		code: "01",
		scopeIndex: 0,
		title: {
			es: "Landing pages y sitios web",
			en: "Landing pages and websites",
		},
		pitch: {
			es: "Páginas que presentan tu negocio, captan contactos y cargan rápido en el celular.",
			en: "Pages that present your business, capture leads, and load fast on mobile.",
		},
		deliverables: {
			es: [
				"Diseño que se ve bien en celular y computadora",
				"Preparada para aparecer en Google (títulos, descripciones y velocidad)",
				"Formulario o botón de WhatsApp conectado a tu contacto",
				"Publicada con tu propio dominio",
			],
			en: [
				"Design that looks right on phone and desktop",
				"Ready to appear on Google (titles, descriptions, and speed)",
				"Contact form or WhatsApp button connected to your inbox",
				"Published on your own domain",
			],
		},
		timeline: {
			duration: { es: "2–3 semanas", en: "2–3 weeks" },
			totalWeeks: 3,
			phases: [
				{
					label: { es: "Alcance y diseño", en: "Scope & design" },
					weekRange: { es: "Sem 1", en: "Wk 1" },
					detail: {
						es: "Estructura de la página, textos base y diseño visual.",
						en: "Page structure, core copy, and visual layout.",
					},
					start: 0,
					span: 1,
				},
				{
					label: { es: "Desarrollo web", en: "Web build" },
					weekRange: { es: "Sem 1–2", en: "Wk 1–2" },
					detail: {
						es: "Maquetación responsive, formulario y enlace a WhatsApp.",
						en: "Responsive build, contact form, and WhatsApp flow.",
					},
					start: 0.8,
					span: 1.4,
				},
				{
					label: { es: "SEO y velocidad", en: "SEO & speed" },
					weekRange: { es: "Sem 2–3", en: "Wk 2–3" },
					detail: {
						es: "Metadatos, optimización de imágenes y pruebas móviles.",
						en: "Metadata, image optimization, and mobile checks.",
					},
					start: 1.9,
					span: 0.7,
				},
				{
					label: { es: "Lanzamiento", en: "Launch" },
					weekRange: { es: "Sem 3", en: "Wk 3" },
					detail: {
						es: "Publicación en tu dominio y entrega del repositorio.",
						en: "Live deploy on your domain and repository handoff.",
					},
					start: 2.4,
					span: 0.6,
				},
			],
		},
	},
	{
		code: "02",
		scopeIndex: 1,
		title: {
			es: "Apps móviles",
			en: "Mobile apps",
		},
		pitch: {
			es: "Una app para iOS y Android con un solo desarrollo, conectada a los datos de tu negocio.",
			en: "One app for iOS and Android, built once and connected to your business data.",
		},
		deliverables: {
			es: [
				"App para iOS y Android (React Native o Flutter)",
				"Registro e inicio de sesión de usuarios",
				"Pagos o notificaciones si tu negocio los necesita",
				"Ayuda para publicarla en App Store y Google Play",
			],
			en: [
				"iOS and Android app (React Native or Flutter)",
				"User sign-up and login",
				"Payments or notifications if your business needs them",
				"Help publishing it on the App Store and Google Play",
			],
		},
		timeline: {
			duration: { es: "5–6 semanas", en: "5–6 weeks" },
			totalWeeks: 6,
			phases: [
				{
					label: { es: "Flujos y UI", en: "Flows & UI" },
					weekRange: { es: "Sem 1–2", en: "Wk 1–2" },
					detail: {
						es: "Pantallas clave, navegación y conexión con datos.",
						en: "Key screens, navigation, and data model setup.",
					},
					start: 0,
					span: 1.8,
				},
				{
					label: { es: "App iOS / Android", en: "iOS & Android" },
					weekRange: { es: "Sem 2–4", en: "Wk 2–4" },
					detail: {
						es: "Funcionalidades principales y demos semanales en pruebas.",
						en: "Core features with weekly testable builds.",
					},
					start: 1.5,
					span: 2.7,
				},
				{
					label: { es: "Pagos y notif.", en: "Payments & push" },
					weekRange: { es: "Sem 4–5", en: "Wk 4–5" },
					detail: {
						es: "Sesiones, cobros o notificaciones push si aplican.",
						en: "Auth, payments, or push notifications as needed.",
					},
					start: 3.8,
					span: 1.3,
				},
				{
					label: { es: "Tiendas y QA", en: "Stores & QA" },
					weekRange: { es: "Sem 6", en: "Wk 6" },
					detail: {
						es: "Pruebas finales y envío a App Store y Google Play.",
						en: "Final QA and App Store / Google Play submission.",
					},
					start: 5,
					span: 1,
				},
			],
		},
	},
	{
		code: "03",
		scopeIndex: 2,
		title: {
			es: "Sistemas a medida",
			en: "Custom systems",
		},
		pitch: {
			es: "Paneles, herramientas internas y plataformas con suscripción que reemplazan hojas de cálculo y trabajo manual.",
			en: "Panels, internal tools, and subscription platforms that replace spreadsheets and manual work.",
		},
		deliverables: {
			es: [
				"Panel de administración con usuarios y permisos",
				"Tus datos guardados y organizados de forma segura",
				"Reportes y exportación de datos",
				"Documentación para que tu equipo lo pueda mantener",
			],
			en: [
				"Admin panel with users and permissions",
				"Your data stored and organized securely",
				"Reports and data export",
				"Documentation so your team can maintain it",
			],
		},
		timeline: {
			duration: { es: "4–6 semanas", en: "4–6 weeks" },
			totalWeeks: 6,
			phases: [
				{
					label: { es: "Datos y roles", en: "Data & roles" },
					weekRange: { es: "Sem 1", en: "Wk 1" },
					detail: {
						es: "Base de datos, permisos y reglas de negocio.",
						en: "Database schema, permissions, and business rules.",
					},
					start: 0,
					span: 1.3,
				},
				{
					label: { es: "Panel operativo", en: "Core panel" },
					weekRange: { es: "Sem 2–4", en: "Wk 2–4" },
					detail: {
						es: "Módulos principales con avances semanales en staging.",
						en: "Core modules with weekly staging demos.",
					},
					start: 1.1,
					span: 3,
				},
				{
					label: { es: "Reportes y export", en: "Reports & export" },
					weekRange: { es: "Sem 4–5", en: "Wk 4–5" },
					detail: {
						es: "Filtros, exportación y validaciones con tu equipo.",
						en: "Filters, exports, and validation with your team.",
					},
					start: 3.8,
					span: 1.3,
				},
				{
					label: { es: "Docs y deploy", en: "Docs & deploy" },
					weekRange: { es: "Sem 6", en: "Wk 6" },
					detail: {
						es: "Producción, capacitación breve y guía de mantenimiento.",
						en: "Production launch, handoff, and maintenance docs.",
					},
					start: 5,
					span: 1,
				},
			],
		},
	},
	{
		code: "04",
		scopeIndex: 3,
		title: {
			es: "Pagos, conexiones y sistema interno",
			en: "Payments, integrations, and internal systems",
		},
		pitch: {
			es: "Cobros con Stripe, conexión con otros sistemas y un sistema interno ordenado, listo para crecer. También arreglo sistemas que ya cuesta cambiar.",
			en: "Stripe payments, connections to other systems, and a well-organized internal system, ready to grow. I also fix systems that have become hard to change.",
		},
		deliverables: {
			es: [
				"Pasar tus datos a un sistema nuevo sin perderlos (Laravel, PostgreSQL)",
				"Cobros con Stripe y pruebas automáticas antes de que un error llegue al usuario",
				"Despliegue en servidores Linux/VM (Google Cloud o AWS por SSH), dominios, SSL y redirecciones",
				"Revisión de arquitectura para que cambiar una parte no rompa otra",
			],
			en: [
				"Moving your data to a new system without losing it (Laravel, PostgreSQL)",
				"Stripe billing and automated tests that catch errors before users see them",
				"Linux/VM server setup (Google Cloud or AWS over SSH), domains, SSL certificates, and redirects",
				"Architecture review so changing one part does not break another",
			],
		},
		timeline: {
			duration: { es: "3–4 semanas", en: "3–4 weeks" },
			totalWeeks: 4,
			phases: [
				{
					label: { es: "Auditoría y mapa", en: "Audit & map" },
					weekRange: { es: "Sem 1", en: "Wk 1" },
					detail: {
						es: "Revisión de cuellos de botella y plan sin cortes.",
						en: "Bottleneck review and zero-downtime plan.",
					},
					start: 0,
					span: 1,
				},
				{
					label: { es: "Stripe / migración", en: "Stripe / migration" },
					weekRange: { es: "Sem 1–3", en: "Wk 1–3" },
					detail: {
						es: "Webhooks, conexiones o migración de datos segura.",
						en: "Idempotent webhooks, integrations, or safe migration.",
					},
					start: 0.8,
					span: 2,
				},
				{
					label: { es: "Pruebas clave", en: "Critical tests" },
					weekRange: { es: "Sem 3–4", en: "Wk 3–4" },
					detail: {
						es: "Tests automáticos en flujos de cobro e integridad.",
						en: "Automated tests covering billing and data integrity.",
					},
					start: 2.4,
					span: 1,
				},
				{
					label: { es: "Pase a producción", en: "Production cutover" },
					weekRange: { es: "Sem 4", en: "Wk 4" },
					detail: {
						es: "Despliegue controlado y verificación en vivo.",
						en: "Controlled rollout and live verification.",
					},
					start: 3.3,
					span: 0.7,
				},
			],
		},
	},
	{
		code: "05",
		scopeIndex: 4,
		title: {
			es: "IA en productos digitales",
			en: "AI for digital products",
		},
		pitch: {
			es: "Integro IA en webs, apps o sistemas a medida para resolver una tarea concreta de tu negocio. Primero definimos el problema; después elegimos la solución más simple.",
			en: "I integrate AI into websites, apps, or custom systems for one concrete task in your business. We define the problem first, then choose the simplest solution.",
		},
		deliverables: {
			es: [
				"Funciones con IA integradas en tu web, app o panel (generación, clasificación o extracción de datos)",
				"Salidas estructuradas y predecibles conectadas a los datos reales de tu producto",
				"Límites claros, validaciones y revisión humana antes de ejecutar acciones críticas",
				"Prompts versionados y documentación para mantenerlo sin depender de pruebas sueltas",
			],
			en: [
				"AI features integrated into your website, app, or dashboard (generation, classification, or data extraction)",
				"Structured, predictable outputs wired to your product's real data",
				"Clear guardrails, validation, and human review before critical actions",
				"Versioned prompts and documentation so your team can maintain it cleanly",
			],
		},
		timeline: {
			duration: { es: "2–3 semanas", en: "2–3 weeks" },
			totalWeeks: 3,
			phases: [
				{
					label: { es: "Definir tarea", en: "Define task" },
					weekRange: { es: "Sem 1", en: "Wk 1" },
					detail: {
						es: "Delimitamos el caso de uso y criterios de éxito.",
						en: "Scope the concrete use case and success criteria.",
					},
					start: 0,
					span: 0.9,
				},
				{
					label: { es: "Flujo y límites", en: "Flow & guardrails" },
					weekRange: { es: "Sem 1–2", en: "Wk 1–2" },
					detail: {
						es: "Conexión al modelo con salidas estructuradas.",
						en: "Model integration with structured outputs.",
					},
					start: 0.8,
					span: 1.2,
				},
				{
					label: { es: "Revisión humana", en: "Human review" },
					weekRange: { es: "Sem 2–3", en: "Wk 2–3" },
					detail: {
						es: "Pruebas con casos reales y control antes de actuar.",
						en: "Real-case testing and approval before action.",
					},
					start: 1.8,
					span: 0.7,
				},
				{
					label: { es: "Prompts y guía", en: "Prompts & docs" },
					weekRange: { es: "Sem 3", en: "Wk 3" },
					detail: {
						es: "Instrucciones versionadas y documentación lista.",
						en: "Versioned prompts and team documentation.",
					},
					start: 2.3,
					span: 0.7,
				},
			],
		},
	},
	{
		code: "06",
		scopeIndex: 5,
		title: {
			es: "Asesoría en agentes de IA",
			en: "AI agent consulting",
		},
		pitch: {
			es: "Sesiones prácticas 1-a-1 o para equipos para trabajar con agentes de IA en proyectos reales (Claude Code, OpenCode, Codex y similares): skills, MCP y flujos completos.",
			en: "Hands-on 1-on-1 or team sessions to work with AI coding agents on real projects (Claude Code, OpenCode, Codex, and similar tools): skills, MCP, and end-to-end workflows.",
		},
		deliverables: {
			es: [
				"Configuración de agentes, servidores MCP y permisos adaptados a tu stack y repositorio",
				"Creación de skills propios, agentes personalizados e instrucciones versionadas en git",
				"Flujo completo para planificar, auditar y programar sin depender de prompts improvisados",
				"Práctica directa sobre tu proyecto real y guía documentada para reutilizar con tu equipo",
			],
			en: [
				"Agent setup, MCP servers, and permissions tailored to your stack and repository",
				"Authoring custom skills, specialized agents, and git-versioned instructions",
				"End-to-end workflow to plan, verify, and ship code without improvised prompts",
				"Live practice on your real codebase plus documented guides your team can reuse",
			],
		},
		timeline: {
			duration: { es: "1–2 semanas", en: "1–2 weeks" },
			totalWeeks: 2,
			phases: [
				{
					label: { es: "Diagnóstico", en: "Assessment" },
					weekRange: { es: "Sem 1", en: "Wk 1" },
					detail: {
						es: "Revisamos tu flujo actual, herramientas y puntos de fricción.",
						en: "Review your current workflow, tools, and bottlenecks.",
					},
					start: 0,
					span: 0.5,
				},
				{
					label: { es: "Setup y MCP", en: "Setup & MCP" },
					weekRange: { es: "Sem 1", en: "Wk 1" },
					detail: {
						es: "Configuramos agentes, servidores MCP y reglas del repositorio.",
						en: "Configure agents, MCP servers, and repository rules.",
					},
					start: 0.4,
					span: 0.65,
				},
				{
					label: { es: "Skills y agentes", en: "Skills & agents" },
					weekRange: { es: "Sem 2", en: "Wk 2" },
					detail: {
						es: "Creamos skills propios y agentes a medida de tu proyecto.",
						en: "Build custom skills and tailored agents for your project.",
					},
					start: 1,
					span: 0.6,
				},
				{
					label: { es: "Práctica y guía", en: "Practice & docs" },
					weekRange: { es: "Sem 2", en: "Wk 2" },
					detail: {
						es: "Sesión aplicada en vivo y documentación lista para el equipo.",
						en: "Live working session and handoff docs for your team.",
					},
					start: 1.5,
					span: 0.5,
				},
			],
		},
	},
];
