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
				"Pruebas automáticas que detectan errores antes de que los vea un usuario",
				"Cobros con Stripe si tu negocio los necesita",
				"Revisión de qué parte hace qué, para que cambiar algo no rompa otra cosa",
			],
			en: [
				"Moving your data to a new system without losing it (Laravel, PostgreSQL)",
				"Automated tests that catch errors before a user sees them",
				"Stripe payments if your business needs them",
				"A review of which part does what, so changing one thing does not break another",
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
			es: "IA y automatización",
			en: "AI and automation",
		},
		pitch: {
			es: "IA para una tarea concreta de tu negocio. Primero definimos la tarea; después elegimos la solución más simple.",
			en: "AI for one concrete task in your business. We define the task first, then choose the simplest solution.",
		},
		deliverables: {
			es: [
				"Asistentes que responden, generan texto o extraen datos dentro de tu producto",
				"Asistentes de IA con límites claros y revisión humana antes de actuar",
				"Instrucciones guardadas con historial de cambios para que tu equipo las reutilice",
				"Documentación para mantenerlo sin depender de una instrucción suelta",
			],
			en: [
				"Assistants that answer, generate text, or extract data inside your product",
				"AI assistants with clear limits and human review before they act",
				"Saved instructions with change history for your team to reuse",
				"Documentation to maintain it without depending on a single loose prompt",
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
];
