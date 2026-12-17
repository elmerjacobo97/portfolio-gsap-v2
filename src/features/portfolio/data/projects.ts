import type { Locale } from "@/shared/i18n/config";
import { t, type Localized } from "@/shared/i18n/t";

export type CaseBlock =
  | { kind: "heading"; text: Localized }
  | { kind: "para"; text: Localized }
  | { kind: "list"; items: readonly Localized[] };

export type Project = {
  /** The locale switcher stays a segment swap, but visible context is translated. */
  slug: string;
  category: "project" | "experience";
  order: number;
  year: number;
  client: Localized;
  liveUrl?: string;
  repoUrl?: string;
  stack: readonly string[];
  role: Localized;
  title: Localized;
  tagline: Localized;
  summary: Localized;
  metrics: readonly { value: string | Localized; label: Localized }[];
  cover?: {
    src: string;
    width: number;
    height: number;
    alt: Localized;
    fit?: "cover" | "contain";
  };
  gallery: readonly {
    src: string;
    width: number;
    height: number;
    alt: Localized;
  }[];
  body: readonly CaseBlock[];
};

export const projects: readonly Project[] = [
  {
    slug: "cmac",
    category: "project",
    order: 2,
    year: 2026,
    client: { es: "Open source · Individual", en: "Open source · Individual" },
    repoUrl: "https://github.com/elmerjacobo97/cmac",
    stack: ["Rust", "CLI", "macOS", "Homebrew", "Agent Skills"],
    role: { es: "Autor · Mantenedor", en: "Author · Maintainer" },
    title: { es: "cmac", en: "cmac" },
    tagline: {
      es: "Encuentra qué llena tu Mac y libera espacio seguro.",
      en: "Find what fills your Mac and free space safely.",
    },
    summary: {
      es: "Herramienta de terminal en desarrollo que muestra qué ocupa espacio, limpia con tu confirmación y desinstala apps junto con los archivos que dejan.",
      en: "A terminal tool in development that shows what takes up space, cleans with your approval, and uninstalls apps along with the files they leave behind.",
    },
    metrics: [
      { value: "Rust", label: { es: "lenguaje", en: "language" } },
      { value: "macOS", label: { es: "plataforma", en: "platform" } },
      { value: "MIT", label: { es: "licencia", en: "license" } },
    ],
    cover: {
      src: "/images/projects/cmac.webp",
      width: 3172,
      height: 1984,
      alt: {
        es: "Repositorio de cmac en GitHub y su README, con la instalación por Homebrew",
        en: "cmac GitHub repository and README, with the Homebrew install command",
      },
    },
    gallery: [],
    body: [
      {
        kind: "heading",
        text: { es: "Qué hace", en: "What it does" },
      },
      {
        kind: "list",
        items: [
          {
            es: "Analiza carpetas y agrupa el espacio recuperable por categoría y nivel de riesgo.",
            en: "Analyzes folders and groups reclaimable space by category and risk level.",
          },
          {
            es: "No borra nada sin --apply y lo que quita va a la Papelera.",
            en: "Removes nothing without --apply, and removed items go to the Trash.",
          },
          {
            es: "Desinstala apps con sus archivos residuales y encuentra duplicados.",
            en: "Uninstalls apps with their leftover files and finds duplicates.",
          },
          {
            es: "Responde en JSON e incluye una skill para asistentes de IA.",
            en: "Outputs JSON and ships a skill for AI assistants.",
          },
        ],
      },
    ],
  },
  {
    slug: "forge",
    category: "project",
    order: 3,
    year: 2026,
    client: { es: "Open source · Individual", en: "Open source · Individual" },
    repoUrl: "https://github.com/elmerjacobo97/forge",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "Tailwind CSS",
      "Node.js",
      "Claude Code",
      "Cursor",
    ],
    role: { es: "Autor · Mantenedor", en: "Author · Maintainer" },
    title: { es: "Forge", en: "Forge" },
    tagline: {
      es: "Un espacio de trabajo para programadores, en web y terminal.",
      en: "A workspace for developers, on the web and in the terminal.",
    },
    summary: {
      es: "Tablero de tareas, reuniones, ideas y recursos en una sola cuenta, con herramientas para usarlo desde la terminal o con un asistente de IA.",
      en: "A task board, meetings, ideas, and resources in one account, with tools to use it from the terminal or with an AI assistant.",
    },
    metrics: [
      { value: "6", label: { es: "herramientas web", en: "web tools" } },
      { value: "3", label: { es: "interfaces", en: "interfaces" } },
      { value: "MIT", label: { es: "licencia", en: "license" } },
    ],
    cover: {
      src: "/images/projects/forge.webp",
      width: 3172,
      height: 1984,
      alt: {
        es: "Repositorio de Forge en GitHub y su README, con las herramientas del workspace",
        en: "Forge GitHub repository and README, with the workspace tools",
      },
    },
    gallery: [],
    body: [
      {
        kind: "heading",
        text: { es: "Qué es", en: "What it is" },
      },
      {
        kind: "para",
        text: {
          es: "Un workspace personal que junta lo que rodea cada entrega: tareas, notas de reuniones, ideas, enlaces de programación, webhooks y monitoreo. Web, CLI y MCP leen y escriben los mismos datos.",
          en: "A personal workspace that gathers everything around a delivery: tasks, meeting notes, ideas, programming links, webhooks, and monitoring. Web, CLI, and MCP read and write the same data.",
        },
      },
      {
        kind: "heading",
        text: { es: "Cómo funciona", en: "How it works" },
      },
      {
        kind: "list",
        items: [
          {
            es: "Dev Board con proyectos, tickets y prioridades. Meetings e Ideas guardan notas, decisiones y pendientes.",
            en: "Dev Board with projects, tickets, and priorities. Meetings and Ideas keep notes, decisions, and open items.",
          },
          {
            es: "Webhook Inspector y Uptime Monitor para inspeccionar peticiones y vigilar endpoints.",
            en: "Webhook Inspector and Uptime Monitor to inspect requests and watch endpoints.",
          },
          {
            es: "Resources para guardar enlaces de programación, documentación y snippets.",
            en: "Resources to save programming links, documentation, and snippets.",
          },
          {
            es: "forge-cli y un MCP remoto operan proyectos, tickets, ideas y recursos sobre el mismo backend. Hay skills para Claude Code, Cursor, Codex, OpenCode y Antigravity.",
            en: "forge-cli and a remote MCP operate projects, tickets, ideas, and resources on the same backend. Skills ship for Claude Code, Cursor, Codex, OpenCode, and Antigravity.",
          },
        ],
      },
      {
        kind: "heading",
        text: { es: "Construcción", en: "Build" },
      },
      {
        kind: "list",
        items: [
          {
            es: "Monorepo con Next.js, React, TypeScript estricto, Tailwind CSS, shadcn/ui y Supabase (Postgres con RLS, auth y realtime).",
            en: "Monorepo with Next.js, React, strict TypeScript, Tailwind CSS, shadcn/ui, and Supabase (Postgres with RLS, auth, and realtime).",
          },
          {
            es: "Cada feature nace de una spec versionada y se cubre con tests de Vitest. Construido con Claude Code y Cursor.",
            en: "Every feature starts from a versioned spec and is covered by Vitest tests. Built with Claude Code and Cursor.",
          },
        ],
      },
    ],
  },
  {
    slug: "spec-flow-skills",
    category: "project",
    order: 4,
    year: 2026,
    client: { es: "Open source · Individual", en: "Open source · Individual" },
    repoUrl: "https://github.com/elmerjacobo97/spec-flow-skills",
    stack: ["Claude Code", "Agent Skills", "Markdown", "Cursor", "Spec-driven"],
    role: { es: "Autor · Mantenedor", en: "Author · Maintainer" },
    title: { es: "Spec Flow Skills", en: "Spec Flow Skills" },
    tagline: {
      es: "Un método para que la IA planifique antes de programar.",
      en: "A method for AI assistants to plan before they code.",
    },
    summary: {
      es: "Ocho instrucciones open source que separan planificar, aprobar y programar, para que el asistente no improvise decisiones de producto.",
      en: "Eight open-source instructions that separate planning, approval, and coding, so the assistant does not improvise product decisions.",
    },
    metrics: [
      { value: "8", label: { es: "skills", en: "skills" } },
      { value: "5+", label: { es: "agentes", en: "agents" } },
      { value: "MIT", label: { es: "licencia", en: "license" } },
    ],
    cover: {
      src: "/images/projects/spec-flow-skills.webp",
      width: 3172,
      height: 1984,
      alt: {
        es: "Repositorio de Spec Flow Skills en GitHub y su README, con el flujo de specs",
        en: "Spec Flow Skills GitHub repository and README, with the spec workflow",
      },
    },
    gallery: [],
    body: [
      {
        kind: "heading",
        text: { es: "Por qué existe", en: "Why it exists" },
      },
      {
        kind: "para",
        text: {
          es: "Un prompt amplio deja decenas de decisiones invisibles en el chat. En la siguiente sesión el agente puede olvidar esas decisiones o improvisar en otra dirección.",
          en: "A broad prompt leaves dozens of product decisions hidden in chat. In the next session, an agent can forget them or improvise in a different direction.",
        },
      },
      {
        kind: "heading",
        text: { es: "El contrato", en: "The contract" },
      },
      {
        kind: "list",
        items: [
          {
            es: "/spec hace preguntas, documenta decisiones y guarda un Draft versionado en git. /product-spec y /spec-explore aclaran el caso de negocio y las opciones antes.",
            en: "/spec asks questions, documents decisions, and saves a Draft versioned in git. /product-spec and /spec-explore clarify the business case and options first.",
          },
          {
            es: "La aprobación ocurre fuera del chat y requiere que una persona cambie el estado a Approved.",
            en: "Approval happens outside chat and requires a person to change the status to Approved.",
          },
          {
            es: "/spec-impl valida ese estado e implementa grupo por grupo, con pausa para revisar y commitear cada uno.",
            en: "/spec-impl validates that state and implements group by group, pausing to review and commit each one.",
          },
          {
            es: "/spec-edit, /spec-verify, /spec-status y /spec-close mantienen la spec viva: editar, auditar contra el código, ver el tablero y cerrar.",
            en: "/spec-edit, /spec-verify, /spec-status, and /spec-close keep the spec alive: edit, audit against code, view the board, and close.",
          },
          {
            es: "Se instala con un comando en Claude Code, Cursor, Codex, Antigravity y OpenCode.",
            en: "Installs with one command on Claude Code, Cursor, Codex, Antigravity, and OpenCode.",
          },
        ],
      },
    ],
  },
  {
    slug: "tech-architecture-skills",
    category: "project",
    order: 5,
    year: 2026,
    client: { es: "Open source · Individual", en: "Open source · Individual" },
    repoUrl: "https://github.com/elmerjacobo97/tech-architecture-skills",
    stack: [
      "Claude Code",
      "Agent Skills",
      "Next.js",
      "React",
      "Nuxt",
      "Flutter",
      "Markdown",
    ],
    role: { es: "Autor · Mantenedor", en: "Author · Maintainer" },
    title: { es: "Architecture Skills", en: "Architecture Skills" },
    tagline: {
      es: "Reglas de organización del código, una vez por tecnología.",
      en: "Rules for organizing code, set once per technology.",
    },
    summary: {
      es: "Instrucciones open source que fijan cómo organizar código, estado, rutas y pruebas en Next.js, React, Nuxt y Flutter, sin que la IA improvise.",
      en: "Open-source instructions that set how to organize code, state, routes, and tests in Next.js, React, Nuxt, and Flutter, so AI does not improvise.",
    },
    metrics: [
      { value: "4", label: { es: "stacks", en: "stacks" } },
      { value: "5", label: { es: "agentes", en: "agents" } },
      { value: "MIT", label: { es: "licencia", en: "license" } },
    ],
    cover: {
      src: "/images/projects/tech-architecture-skills.webp",
      width: 3172,
      height: 1984,
      alt: {
        es: "Repositorio de Architecture Skills en GitHub y su README, con los stacks cubiertos",
        en: "Architecture Skills GitHub repository and README, with the covered stacks",
      },
    },
    gallery: [],
    body: [
      {
        kind: "heading",
        text: { es: "Por qué existe", en: "Why it exists" },
      },
      {
        kind: "para",
        text: {
          es: "Cuando le pides a un agente crear una app en Next.js, React, Nuxt o Flutter, toma decenas de decisiones de arquitectura por su cuenta y las esconde en el código. Estas skills fijan el estándar una sola vez por tecnología.",
          en: "When you ask an agent to build a Next.js, React, Nuxt, or Flutter app, it makes dozens of architecture decisions on its own and buries them in code. These skills lock the standard once per stack.",
        },
      },
      {
        kind: "heading",
        text: { es: "Qué incluye", en: "What is included" },
      },
      {
        kind: "list",
        items: [
          {
            es: "next-architecture y react-architecture: estructura feature-based, App Router o TanStack Router, TanStack Query, Zod, Tailwind CSS y shadcn/ui.",
            en: "next-architecture and react-architecture: feature-based layout, App Router or TanStack Router, TanStack Query, Zod, Tailwind CSS, and shadcn/ui.",
          },
          {
            es: "nuxt-architecture: Nuxt con App directory, Nitro, Pinia, composables y validación con Zod.",
            en: "nuxt-architecture: Nuxt with App directory, Nitro, Pinia, composables, and Zod validation.",
          },
          {
            es: "flutter-architecture: Riverpod con codegen, go_router, dio, freezed, fpdart y Clean Architecture opcional.",
            en: "flutter-architecture: Riverpod codegen, go_router, dio, freezed, fpdart, and optional Clean Architecture.",
          },
          {
            es: "Carga bajo demanda o como slash command (/next-architecture, /flutter-architecture) y se combina directo con Spec Flow Skills.",
            en: "Loads on demand or as a slash command (/next-architecture, /flutter-architecture) and pairs directly with Spec Flow Skills.",
          },
        ],
      },
    ],
  },
  {
    slug: "driftwatch",
    category: "project",
    order: 6,
    year: 2026,
    client: { es: "Open source · Individual", en: "Open source · Individual" },
    liveUrl: "https://www.npmjs.com/package/@codigoconelmer/driftwatch",
    repoUrl: "https://github.com/elmerjacobo97/driftwatch",
    stack: [
      "TypeScript",
      "Node.js",
      "Telegram API",
      "Slack API",
      "Discord API",
      "Docker",
    ],
    role: { es: "Autor · Mantenedor", en: "Author · Maintainer" },
    title: { es: "DriftWatch", en: "DriftWatch" },
    tagline: {
      es: "Detecta a tiempo cambios que rompen tu aplicación.",
      en: "Detect schema changes before they break your app.",
    },
    summary: {
      es: "Programa que vigila servicios externos y avisa por Telegram, Slack o Discord cuando cambia la forma de sus respuestas.",
      en: "A program that watches external services and alerts you on Telegram, Slack, or Discord when the shape of their responses changes.",
    },
    metrics: [
      { value: "Node.js", label: { es: "runtime", en: "runtime" } },
      { value: "3", label: { es: "canales de alerta", en: "alert channels" } },
      { value: "MIT", label: { es: "licencia", en: "license" } },
    ],
    cover: {
      src: "/images/projects/driftwatch-showcase.webp",
      width: 3172,
      height: 1984,
      alt: {
        es: "Repositorio de GitHub y paquete npm de DriftWatch con una alerta de cambios de schema",
        en: "DriftWatch GitHub repository and npm package with a schema-change alert",
      },
    },
    gallery: [],
    body: [
      {
        kind: "heading",
        text: { es: "El problema", en: "The problem" },
      },
      {
        kind: "para",
        text: {
          es: "Una API externa puede renombrar una key o cambiar un tipo sin aviso. La aplicación falla en producción antes de que el equipo se entere.",
          en: "An external API can rename a key or change a type without notice. The application fails in production before the team finds out.",
        },
      },
      {
        kind: "heading",
        text: { es: "Cómo funciona", en: "How it works" },
      },
      {
        kind: "list",
        items: [
          {
            es: "Extrae keys y tipos de cada respuesta, nunca sus valores.",
            en: "It extracts keys and types from each response, never their values.",
          },
          {
            es: "Compara snapshots y muestra exactamente qué se añadió, eliminó o cambió.",
            en: "It compares snapshots and shows exactly what was added, removed, or changed.",
          },
          {
            es: "Corre como daemon, proceso en background o contenedor Docker sin SDK en la app.",
            en: "It runs as a daemon, background process, or Docker container without an SDK in the app.",
          },
          {
            es: "Envía el diff por Telegram, Slack o Discord.",
            en: "It sends the diff through Telegram, Slack, or Discord.",
          },
        ],
      },
    ],
  },
  {
    slug: "ibc-admin-platform",
    category: "experience",
    order: 2,
    year: 2026,
    client: { es: "ABEHA · IBC", en: "ABEHA · IBC" },
    stack: [
      "Laravel",
      "Inertia",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "Tailwind CSS",
    ],
    role: { es: "Desarrollador full stack", en: "Full Stack Developer" },
    title: { es: "IBC Admin Platform", en: "IBC Admin Platform" },
    tagline: {
      es: "Control financiero de eventos, del gasto al cierre.",
      en: "Financial control for events, from expense to close.",
    },
    summary: {
      es: "Plataforma en desarrollo para administrar proveedores, solicitudes de pago, aprobaciones, tesorería, ingresos y el estado de resultados de cada evento.",
      en: "A platform in development to manage suppliers, payment requests, approvals, treasury, income, and the profit and loss statement of each event.",
    },
    metrics: [
      { value: "12", label: { es: "módulos planificados", en: "planned modules" } },
      {
        value: "2026",
        label: { es: "en desarrollo desde", en: "in development since" },
      },
    ],
    gallery: [],
    body: [
      {
        kind: "heading",
        text: { es: "Contexto", en: "Context" },
      },
      {
        kind: "para",
        text: {
          es: "IBC necesita seguir el ciclo financiero de sus eventos y proyectos en un solo sistema. Se construye como un monolito modular en Laravel con Inertia y React.",
          en: "IBC needs to follow the financial cycle of its events and projects in one system. It is built as a modular Laravel monolith with Inertia and React.",
        },
      },
      {
        kind: "heading",
        text: { es: "Avance", en: "Progress" },
      },
      {
        kind: "list",
        items: [
          {
            es: "Administración de usuarios y empresas.",
            en: "User and company administration.",
          },
          {
            es: "Proyectos como centros de costo de cada empresa.",
            en: "Projects as cost centers of each company.",
          },
          {
            es: "Búsqueda global con una fuente por módulo.",
            en: "Global search with one source per module.",
          },
        ],
      },
    ],
  },
  {
    slug: "tarjetly",
    category: "experience",
    order: 3,
    year: 2025,
    client: { es: "Tarjetly · plataforma B2B con suscripción", en: "Tarjetly · B2B SaaS" },
    liveUrl: "https://tarjetly.com",
    stack: ["React", "TypeScript", "Laravel", "PostgreSQL", "Groq", "Stripe", "GCP"],
    role: { es: "Desarrollador full stack", en: "Full Stack Developer" },
    title: { es: "Tarjetly", en: "Tarjetly" },
    tagline: {
      es: "Tarjetas digitales corporativas con pagos e IA aplicada.",
      en: "Corporate digital cards with payments and applied AI.",
    },
    summary: {
      es: "Panel para crear y gestionar tarjetas digitales, con suscripciones de pago (Stripe) y textos generados con IA a partir de los datos reales de cada perfil.",
      en: "A panel for creating and managing digital cards, with paid Stripe subscriptions and AI-written content built from real profile data.",
    },
    metrics: [
      { value: "200+", label: { es: "usuarios activos", en: "active users" } },
      {
        value: "2024",
        label: { es: "en producción desde", en: "in production since" },
      },
      {
        value: "2",
        label: { es: "integraciones clave", en: "core integrations" },
      },
    ],
    cover: {
      src: "/images/projects/tarjetly-showcase.webp",
      width: 1600,
      height: 1000,
      alt: {
        es: "Landing de Tarjetly junto a una tarjeta digital mostrada en un teléfono",
        en: "Tarjetly landing page beside a digital card displayed on a phone",
      },
    },
    gallery: [],
    body: [
      {
        kind: "heading",
        text: { es: "Contexto", en: "Context" },
      },
      {
        kind: "para",
        text: {
          es: "Tarjetly permite a profesionales y empresas crear tarjetas digitales, administrar prospectos y reemplazar tarjetas físicas. Es un SaaS B2B con usuarios y pagos reales.",
          en: "Tarjetly lets professionals and companies create digital cards, manage leads, and replace physical cards. It is a B2B SaaS with real users and payments.",
        },
      },
      {
        kind: "heading",
        text: { es: "Responsabilidad", en: "Responsibility" },
      },
      {
        kind: "list",
        items: [
          {
            es: "Dashboard React y TypeScript con editor, onboarding y estados de checkout.",
            en: "React and TypeScript dashboard with an editor, onboarding, and checkout states.",
          },
          {
            es: "API Laravel con Sanctum, roles de equipo y webhooks idempotentes de Stripe.",
            en: "Laravel API with Sanctum, team roles, and idempotent Stripe webhooks.",
          },
          {
            es: "Groq usa datos estructurados del perfil para generar bios y sugerencias predecibles.",
            en: "Groq uses structured profile data to generate predictable bios and suggestions.",
          },
          {
            es: "Playwright cubre los caminos críticos de registro y pago.",
            en: "Playwright covers the critical registration and payment paths.",
          },
        ],
      },
      {
        kind: "heading",
        text: { es: "Resultado", en: "Outcome" },
      },
      {
        kind: "para",
        text: {
          es: "Más de 200 usuarios activos, suscripciones de punta a punta e IA aplicada a un problema concreto del producto.",
          en: "More than 200 active users, end-to-end subscriptions, and AI applied to a concrete product problem.",
        },
      },
    ],
  },
  {
    slug: "gastly",
    category: "project",
    order: 1,
    year: 2025,
    client: { es: "Producto personal", en: "Personal product" },
    repoUrl: "https://github.com/elmerjacobo97/Gastly",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "TanStack Query",
      "Tailwind CSS",
      "Recharts",
      "Zod",
    ],
    role: { es: "Fundador y desarrollador", en: "Solo founder · Full Stack" },
    title: { es: "Gastly", en: "Gastly" },
    tagline: {
      es: "Finanzas personales diseñadas alrededor de uso diario real.",
      en: "Personal finance designed around real daily use.",
    },
    summary: {
      es: "Aplicación para controlar transacciones, presupuestos, préstamos, cuotas, ahorro y pagos recurrentes en un solo sistema.",
      en: "An application for managing transactions, budgets, loans, installments, savings, and recurring payments in one system.",
    },
    metrics: [
      {
        value: "11",
        label: { es: "módulos financieros", en: "finance modules" },
      },
      { value: "Vercel", label: { es: "deploy", en: "deployment" } },
      {
        value: { es: "Diario", en: "Daily" },
        label: { es: "frecuencia de uso", en: "usage frequency" },
      },
    ],
    cover: {
      src: "/images/projects/gastly.webp",
      width: 3172,
      height: 1984,
      alt: {
        es: "Repositorio de Gastly en GitHub y su README, con la instalación del CLI",
        en: "Gastly GitHub repository and README, with the CLI install command",
      },
    },
    gallery: [],
    body: [
      {
        kind: "heading",
        text: { es: "Motivación", en: "Motivation" },
      },
      {
        kind: "para",
        text: {
          es: "Las apps existentes requerían demasiada configuración o no representaban cómo organizo cuotas, préstamos, gastos fijos y presupuestos por categoría. Construí la herramienta que necesitaba usar.",
          en: "Existing apps required too much setup or did not match how I manage installments, loans, fixed expenses, and category budgets. I built the tool I needed to use.",
        },
      },
      {
        kind: "heading",
        text: { es: "Arquitectura", en: "Architecture" },
      },
      {
        kind: "list",
        items: [
          {
            es: "Next.js con App Router y estructura feature-based por dominio.",
            en: "Next.js with App Router and a domain-based feature structure.",
          },
          {
            es: "Supabase para base de datos y autenticación, separado entre browser, server y proxy.",
            en: "Supabase for database and authentication, split across browser, server, and proxy clients.",
          },
          {
            es: "TanStack Query para estado del servidor y Zod en formularios y acceso a datos.",
            en: "TanStack Query for server state and Zod in forms and the data-access layer.",
          },
          {
            es: "Sistema de diseño propio con tokens documentados para color, tipografía y espaciado.",
            en: "A custom design system with documented color, typography, and spacing tokens.",
          },
        ],
      },
    ],
  },
  {
    slug: "sismol",
    category: "experience",
    order: 5,
    year: 2024,
    client: { es: "ABEHA · Operaciones", en: "ABEHA · Operations" },
    liveUrl: "https://sismol.c2e.mx/",
    stack: ["React", "TypeScript", "Laravel", "PostgreSQL"],
    role: { es: "Desarrollador full stack", en: "Full Stack Developer" },
    title: { es: "Sismol", en: "Sismol" },
    tagline: {
      es: "Panel operativo para sistemas de captación de agua.",
      en: "Operations dashboard for water harvesting systems.",
    },
    summary: {
      es: "Panel interno con sensores, métricas, alertas y reportes para centralizar la operación del sistema de captación pluvial de ABEHA.",
      en: "An internal panel with sensors, metrics, alerts, and reports that centralizes operations for ABEHA rainwater harvesting systems.",
    },
    metrics: [
      {
        value: { es: "Interno", en: "Internal" },
        label: { es: "tipo de producto", en: "product type" },
      },
      {
        value: "4",
        label: { es: "tecnologías núcleo", en: "core technologies" },
      },
      {
        value: { es: "Producción", en: "Production" },
        label: { es: "estado", en: "status" },
      },
    ],
    gallery: [],
    body: [
      {
        kind: "heading",
        text: { es: "Necesidad operativa", en: "Operational need" },
      },
      {
        kind: "para",
        text: {
          es: "El equipo técnico necesitaba una vista central de sensores, alertas, métricas de flujo y reportes por período. Mostrar datos no era suficiente: debían servir para tomar decisiones.",
          en: "The technical team needed one view of sensors, alerts, flow metrics, and period reports. Showing data was not enough: it had to support decisions.",
        },
      },
      {
        kind: "heading",
        text: { es: "Qué construí", en: "What I built" },
      },
      {
        kind: "list",
        items: [
          {
            es: "Interfaz React y TypeScript para monitoreo operativo.",
            en: "A React and TypeScript interface for operational monitoring.",
          },
          {
            es: "API Laravel con alertas configurables por umbral.",
            en: "A Laravel API with configurable threshold alerts.",
          },
          {
            es: "Reportes exportables por fechas y sensor.",
            en: "Reports exportable by date range and sensor.",
          },
          {
            es: "Autenticación por roles para diferentes niveles del equipo.",
            en: "Role-based authentication for different team access levels.",
          },
        ],
      },
    ],
  },
  {
    slug: "tlalocapp",
    category: "experience",
    order: 4,
    year: 2024,
    client: { es: "ABEHA · Institución académica", en: "ABEHA · Academic institution" },
    liveUrl: "https://admin.tlalocapp.com",
    stack: ["React", "React Native", "TypeScript", "Laravel", "PostgreSQL", "PostGIS", "GCP"],
    role: { es: "Desarrollador full stack", en: "Full Stack Developer" },
    title: { es: "TlalocApp", en: "TlalocApp" },
    tagline: {
      es: "Monitoreo de captación pluvial en web y Android.",
      en: "Rainwater harvesting monitoring on web and Android.",
    },
    summary: {
      es: "App móvil de campo y panel web con mapas, datos satelitales de lluvia, reportes en Excel y notificaciones. Más de 180 usuarios activos en dos plataformas.",
      en: "A field mobile app and web panel with maps, satellite rainfall data, Excel reports, and notifications. More than 180 active users across two platforms.",
    },
    metrics: [
      { value: "180+", label: { es: "usuarios activos", en: "active users" } },
      { value: "Web + Android", label: { es: "plataformas", en: "platforms" } },
      { value: "PostGIS", label: { es: "datos geoespaciales", en: "geospatial data" } },
    ],
    gallery: [],
    body: [
      {
        kind: "heading",
        text: { es: "Contexto", en: "Context" },
      },
      {
        kind: "para",
        text: {
          es: "Instituciones y equipos de campo necesitaban registrar sistemas de captación pluvial en zonas rurales, consultar lluvia satelital y consolidar reportes desde un solo panel administrativo.",
          en: "Institutions and field teams needed to register rainwater harvesting systems in rural areas, inspect satellite rainfall data, and consolidate reports from one admin dashboard.",
        },
      },
      {
        kind: "heading",
        text: { es: "Qué construí", en: "What I built" },
      },
      {
        kind: "list",
        items: [
          {
            es: "App móvil en React Native con mapas interactivos, notificaciones push (Firebase + Notifee) y manejo de conectividad inestable en campo.",
            en: "React Native field app with interactive maps, push notifications (Firebase + Notifee), and resilient handling for unstable field connectivity.",
          },
          {
            es: "Panel administrativo en React, TypeScript, TanStack Router y TanStack Query para gestionar instalaciones, usuarios y reportes en Excel.",
            en: "Admin dashboard in React, TypeScript, TanStack Router, and TanStack Query to manage installations, users, and Excel exports.",
          },
          {
            es: "Backend en Laravel y PostgreSQL/PostGIS conectado a datos satelitales de precipitación (CHIRPS) desplegado en GCP.",
            en: "Laravel and PostgreSQL/PostGIS backend wired to CHIRPS satellite rainfall data and deployed on GCP.",
          },
        ],
      },
    ],
  },
  {
    slug: "pluviora",
    category: "experience",
    order: 6,
    year: 2026,
    client: { es: "ABEHA · Captación pluvial", en: "ABEHA · Rainwater harvesting" },
    liveUrl: "https://pluviora.abeha.mx/",
    stack: ["Flutter", "Dart", "Riverpod", "GoRouter", "Geolocator", "i18n (ES/EN)"],
    role: { es: "Desarrollador móvil", en: "Mobile developer" },
    title: { es: "Pluviora", en: "Pluviora" },
    tagline: {
      es: "Calculadora de captación pluvial para web y Android.",
      en: "Rainwater harvesting calculator for web and Android.",
    },
    summary: {
      es: "App en Flutter que calcula cuántos litros de lluvia puede captar un techo según área, material y ubicación GPS, traduciéndolo a botellas, duchas y días de suministro en Perú, México y Nicaragua.",
      en: "Flutter app that estimates how many liters of rainwater a roof can collect from area, roof material, and GPS location, translating results into bottles, showers, and days of supply across Peru, Mexico, and Nicaragua.",
    },
    metrics: [
      { value: "3", label: { es: "países", en: "countries" } },
      { value: "Web + Android", label: { es: "plataformas", en: "platforms" } },
      { value: "ES / EN", label: { es: "idiomas", en: "languages" } },
    ],
    gallery: [],
    body: [
      {
        kind: "heading",
        text: { es: "Qué resuelve", en: "What it solves" },
      },
      {
        kind: "para",
        text: {
          es: "Ayuda a familias, técnicos y organizaciones a estimar en segundos cuánta agua de lluvia pueden aprovechar en su techo, sin tablas manuales ni fórmulas técnicas complejas.",
          en: "Helps families, technicians, and organizations estimate in seconds how much rainwater their roof can harvest, without manual lookup tables or complex formulas.",
        },
      },
      {
        kind: "heading",
        text: { es: "Qué construí", en: "What I built" },
      },
      {
        kind: "list",
        items: [
          {
            es: "Calculadora reactiva con Riverpod, selector de materiales de techo, ajuste fino del coeficiente de escorrentía y hoja de resultados animada con equivalencias prácticas (botellas, duchas y días de suministro).",
            en: "Reactive Riverpod calculator with roof material selector, runoff coefficient slider, and an animated results sheet with practical equivalencies (bottles, showers, and days of supply).",
          },
          {
            es: "Detección automática de país, región y precipitación vía GPS (geolocator y reverse geocoding) con manejo explícito de permisos y selección manual como respaldo.",
            en: "Automatic country, region, and rainfall detection via GPS (geolocator and reverse geocoding) with explicit permission states and manual selection fallback.",
          },
          {
            es: "Internacionalización completa en español e inglés (.arb + intl), tema claro/oscuro persistido sin parpadeo al arrancar y cobertura con tests unitarios y de widgets.",
            en: "Full Spanish and English localization (.arb + intl), flash-free persisted light/dark themes, and unit plus widget test coverage.",
          },
        ],
      },
    ],
  },
];

export const formatMetricValue = (
  value: string | Localized,
  locale: Locale,
) => (typeof value === "string" ? value : t(value, locale));

export const personalProjects = () =>
  projects
    .filter((project) => project.category === "project")
    .sort((a, b) => a.order - b.order);

export const professionalProjects = () =>
  projects
    .filter((project) => project.category === "experience")
    .sort((a, b) => a.order - b.order);
