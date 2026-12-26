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
    stack: ["Rust", "CLI", "TUI", "macOS", "Homebrew", "Agent Skills"],
    role: { es: "Autor · Mantenedor", en: "Author · Maintainer" },
    title: { es: "cmac", en: "cmac" },
    tagline: {
      es: "Encuentra qué llena tu Mac y libera espacio seguro.",
      en: "Find what fills your Mac and free space safely.",
    },
    summary: {
      es: "CLI y dashboard TUI en Rust que analiza qué ocupa espacio en macOS, limpia con confirmación y desinstala apps junto con los archivos que dejan. Lo uso a diario para mantener mi Mac limpia.",
      en: "Rust CLI and TUI dashboard that analyzes macOS disk usage, cleans with confirmation, and uninstalls apps with their leftover files. I use it daily to keep my Mac clean.",
    },
    metrics: [
      { value: "Rust", label: { es: "lenguaje", en: "language" } },
      { value: "CLI + TUI", label: { es: "interfaz", en: "interface" } },
      { value: { es: "Diario", en: "Daily" }, label: { es: "uso real", en: "real use" } },
    ],
    cover: {
      src: "/images/projects/cmac.webp",
      width: 1586,
      height: 992,
      alt: {
        es: "Repositorio de cmac en GitHub en modo oscuro junto a su terminal TUI ejecutando cmac stats y limpieza segura",
        en: "cmac GitHub repository in dark mode alongside its TUI terminal running cmac stats and safe cleanup",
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
            es: "Analiza carpetas y agrupa el espacio recuperable por categoría y nivel de riesgo, desde la terminal o en un dashboard TUI con pestañas (cmac ui).",
            en: "Analyzes folders and groups reclaimable space by category and risk level, from the CLI or a tabbed TUI dashboard (cmac ui).",
          },
          {
            es: "Dry run por defecto: no borra nada sin --apply, mueve los archivos a la Papelera y permite revertir la limpieza con cmac undo.",
            en: "Dry run by default: removes nothing without --apply, moves items to the Trash, and lets you revert cleanups with cmac undo.",
          },
          {
            es: "Desinstala apps con sus residuos en ~/Library, detecta huérfanos, encuentra duplicados con BLAKE3 (y clones APFS) y revisa launch agents.",
            en: "Uninstalls apps with their ~/Library leftovers, detects orphans, finds duplicates via BLAKE3 (and APFS clones), and audits launch agents.",
          },
          {
            es: "Arquitectura hexagonal modular en Rust, salida --json estable, distribución por Homebrew y skill para asistentes de IA.",
            en: "Modular hexagonal architecture in Rust, stable --json output, Homebrew distribution, and an AI agent skill.",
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
      "Cloudflare Workers",
      "MCP",
      "Tailwind CSS",
      "Node.js CLI",
    ],
    role: { es: "Autor · Mantenedor", en: "Author · Maintainer" },
    title: { es: "Forge", en: "Forge" },
    tagline: {
      es: "Mi espacio de trabajo diario en web, terminal e IA.",
      en: "My daily dev workspace on web, terminal, and AI.",
    },
    summary: {
      es: "Workspace en producción que uso cada día: vista Today, Kanban con timers, Work Log, Docs & Specs con enlaces compartibles, calendario de posts y recursos, conectado por Web, CLI y MCP remoto.",
      en: "Production workspace I use every day: Today home, Kanban with timers, Work Log, Docs & Specs with shareable review links, content calendar, and resources across Web, CLI, and remote MCP.",
    },
    metrics: [
      { value: "Next.js + Supabase", label: { es: "stack", en: "stack" } },
      { value: "Web · CLI · MCP", label: { es: "interfaces", en: "interfaces" } },
      { value: { es: "Diario", en: "Daily" }, label: { es: "uso real", en: "real use" } },
    ],
    cover: {
      src: "/images/projects/forge.webp",
      width: 1586,
      height: 992,
      alt: {
        es: "Repositorio de Forge en GitHub en modo oscuro junto a la interfaz web Today del workspace",
        en: "Forge GitHub repository in dark mode alongside the Today web workspace interface",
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
          es: "Un workspace personal que uso todos los días para organizar mi trabajo real: tareas, tiempos, bitácora semanal, specs técnicas, enlaces de revisión para clientes, calendario de contenido y recursos. Web, CLI y MCP remoto leen y escriben sobre el mismo backend en Supabase.",
          en: "A personal workspace I use every day to run my real work: tasks, time sessions, weekly logs, technical specs, client review links, content calendar, and developer bookmarks. Web, CLI, and remote MCP read and write the same Supabase backend.",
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
            es: "Today y Projects (Dev Board): vista diaria con tickets activos, Review Inbox, Kanban multi-proyecto con timers, sesiones editables de tiempo, handoffs y analítica.",
            en: "Today and Projects (Dev Board): daily home with active tickets, Review Inbox, multi-project Kanban with timers, editable time sessions, handoffs, and analytics.",
          },
          {
            es: "Work Log y reporte semanal: registra trabajo fuera de tickets (reuniones, code reviews, soporte, hitos) y exporta el resumen de la semana en Markdown en un clic.",
            en: "Work Log and weekly summary: tracks off-ticket work (meetings, reviews, support, milestones) and exports a one-click Markdown weekly summary.",
          },
          {
            es: "Docs & Specs: notas, specs, minutas y decisiones en Markdown con enlaces públicos de solo lectura (/s/[token]) y comentarios de clientes.",
            en: "Docs & Specs: Markdown notes, specs, meeting notes, and decisions with read-only public review links (/s/[token]) and client comments.",
          },
          {
            es: "Posts y Resources: calendario de contenido para TikTok (título, descripción y comentario fijado listos para copiar) y gestor de recursos técnicos categorizados.",
            en: "Posts and Resources: TikTok content calendar (copy-ready title, caption, and pinned comment) plus categorized developer bookmarks.",
          },
          {
            es: "CLI, MCP remoto y agent skills: @codigoconelmer/forge-cli, servidor MCP en Cloudflare Workers con GitHub OAuth 2.1 y agent skills para Claude Code, Cursor, Codex, OpenCode y Antigravity.",
            en: "CLI, remote MCP, and agent skills: @codigoconelmer/forge-cli, Cloudflare Workers MCP server with GitHub OAuth 2.1, and agent skills for Claude Code, Cursor, Codex, OpenCode, and Antigravity.",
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
            es: "Monorepo con Next.js 16 (App Router, Server Components y Server Actions), React 19, TypeScript estricto, Tailwind CSS 4, shadcn/ui, Supabase (Postgres con RLS, auth y RPCs transaccionales) y Cloudflare Workers.",
            en: "Monorepo with Next.js 16 (App Router, Server Components, and Server Actions), React 19, strict TypeScript, Tailwind CSS 4, shadcn/ui, Supabase (Postgres with RLS, auth, and transactional RPCs), and Cloudflare Workers.",
          },
          {
            es: "Cada feature nace de una spec versionada y cuenta con tests de Vitest en core, web, CLI y MCP.",
            en: "Every feature starts from a versioned spec and is covered by Vitest tests across core, web, CLI, and MCP.",
          },
        ],
      },
    ],
  },
  {
    slug: "code-base",
    category: "project",
    order: 4,
    year: 2026,
    client: { es: "Producto personal", en: "Personal product" },
    liveUrl: "https://codebase.elmerjacobo.dev/",
    stack: [
      "Astro",
      "TypeScript",
      "Tailwind CSS",
      "Pagefind",
      "Shiki",
      "Mermaid",
      "Agent Skills",
    ],
    role: { es: "Autor · Mantenedor", en: "Author · Maintainer" },
    title: { es: "Code Base", en: "Code Base" },
    tagline: {
      es: "La IA escribe código. Tú debes entenderlo.",
      en: "AI writes code. You need to understand it.",
    },
    summary: {
      es: "Manual técnico personal en Astro con notas sobre mecanismos internos, errores comunes y checklists de revisión, además de agent skills y reglas destiladas para IA.",
      en: "Personal technical handbook in Astro with notes on internals, common pitfalls, and review checklists, plus agent skills and distilled rules for AI.",
    },
    metrics: [
      { value: "Astro", label: { es: "sitio estático", en: "static site" } },
      { value: "Web + Skills", label: { es: "formato", en: "format" } },
      { value: { es: "Diario", en: "Daily" }, label: { es: "uso real", en: "real use" } },
    ],
    cover: {
      src: "/images/projects/code-base.webp",
      width: 1586,
      height: 992,
      alt: {
        es: "Portada de Code Base en modo oscuro junto a una nota de TypeScript con navegación lateral y tabla de contenidos",
        en: "Code Base dark-mode home page alongside a TypeScript note with sidebar navigation and table of contents",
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
          es: "Usar IA para programar no reemplaza entender cómo funcionan los lenguajes y herramientas. Construí un manual propio para estudiar fundamentos, revisar código con criterio y compartir esas mismas reglas con mis agentes.",
          en: "Using AI to code does not replace understanding how languages and tools work. I built my own handbook to study fundamentals, review code with judgment, and share those same rules with my agents.",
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
            es: "Notas técnicas organizadas por tema (JavaScript, TypeScript, CSS, Tailwind CSS, React, Next.js, Accesibilidad, Laravel, PostgreSQL, Git y conceptos de ingeniería) con búsqueda instantánea vía Pagefind.",
            en: "Technical notes organized by topic (JavaScript, TypeScript, CSS, Tailwind CSS, React, Next.js, Accessibility, Laravel, PostgreSQL, Git, and engineering concepts) with instant Pagefind search.",
          },
          {
            es: "Agent skills generadas automáticamente desde las notas y endpoints /rules/<sección>.md, llms.txt y llms-full.txt para que Claude Code, Codex, Cursor u OpenCode apliquen el mismo estándar.",
            en: "Agent skills automatically distilled from the notes plus /rules/<section>.md, llms.txt, and llms-full.txt endpoints so Claude Code, Codex, Cursor, or OpenCode apply the same standard.",
          },
          {
            es: "Sitio 100% estático en Astro sin frameworks de UI: resaltado Shiki con marcadores Good/Bad, diagramas Mermaid, imágenes OG generadas con Satori y validación de esquemas con Zod.",
            en: "100% static Astro site with zero UI frameworks: Shiki highlighting with Good/Bad markers, Mermaid diagrams, Satori-generated OG images, and Zod schema validation.",
          },
        ],
      },
    ],
  },
  {
    slug: "spec-flow-skills",
    category: "project",
    order: 5,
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
      es: "Skills open source que uso a diario para que la IA planifique, diseñe, implemente con TDD por grupos, pruebe y audite sin improvisar decisiones de producto.",
      en: "Open-source skills I use daily so AI plans, designs, implements group by group with TDD, tests, and audits without improvising product decisions.",
    },
    metrics: [
      { value: "Spec-driven", label: { es: "flujo", en: "workflow" } },
      { value: "5+", label: { es: "agentes", en: "agents" } },
      { value: { es: "Diario", en: "Daily" }, label: { es: "uso real", en: "real use" } },
    ],
    cover: {
      src: "/images/projects/spec-flow-skills.webp",
      width: 1586,
      height: 992,
      alt: {
        es: "Repositorio de Spec Flow Skills en GitHub y su README en modo oscuro con las skills del flujo de specs",
        en: "Spec Flow Skills GitHub repository and dark-mode README with the spec-driven skills",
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
            es: "/spec-init, /spec-explore y /product-spec fijan la base del proyecto, exploran opciones contra el código real y definen el caso de negocio antes de diseñar.",
            en: "/spec-init, /spec-explore, and /product-spec set the project foundation, explore tradeoffs against real code, and define the business case first.",
          },
          {
            es: "/spec y /spec-design documentan decisiones, testing seams, diseño de pantallas (DESIGN.md y prototipo HTML) y guardan un Draft versionado en git.",
            en: "/spec and /spec-design document decisions, testing seams, screen specs (DESIGN.md and HTML prototype), and save a git-versioned Draft.",
          },
          {
            es: "La aprobación ocurre fuera del chat y requiere que una persona cambie el estado a Approved.",
            en: "Approval happens outside chat and requires a person to change the status to Approved.",
          },
          {
            es: "/spec-impl valida ese estado e implementa grupo por grupo con TDD vertical, con pausa para revisar y commitear cada entrega.",
            en: "/spec-impl validates that state and implements group by group with vertical-slice TDD, pausing to review and commit each delivery.",
          },
          {
            es: "/spec-qa, /spec-ui-review, /spec-verify, /spec-edit, /spec-status, /spec-close y /spec-retro cubren QA de aceptación, revisión visual en navegador real, auditoría contra código/estándares y cierre.",
            en: "/spec-qa, /spec-ui-review, /spec-verify, /spec-edit, /spec-status, /spec-close, and /spec-retro cover black-box QA, real-browser UI review, code/standards audits, and closing.",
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
    order: 6,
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
      es: "Instrucciones open source que uso en proyectos reales para fijar cómo organizar código, estado, rutas y pruebas en Next.js, React, Nuxt y Flutter, sin que la IA improvise.",
      en: "Open-source instructions I use on real projects to lock how code, state, routes, and tests are organized in Next.js, React, Nuxt, and Flutter, without AI improvising.",
    },
    metrics: [
      { value: "Web + Mobile", label: { es: "cobertura", en: "coverage" } },
      { value: "5+", label: { es: "agentes", en: "agents" } },
      { value: { es: "Activo", en: "Active" }, label: { es: "en proyectos reales", en: "on real projects" } },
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
      { value: "Laravel + React", label: { es: "arquitectura", en: "architecture" } },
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
    stack: ["React", "TypeScript", "Laravel", "PostgreSQL", "AI", "Stripe", "GCP"],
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
        value: { es: "Stripe + IA", en: "Stripe + AI" },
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
            es: "IA integrada que usa datos estructurados del perfil para generar bios y sugerencias predecibles.",
            en: "Integrated AI that uses structured profile data to generate predictable bios and suggestions.",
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
      "Tailwind CSS",
      "Recharts",
      "Zod",
      "Node.js CLI",
    ],
    role: { es: "Fundador y desarrollador", en: "Solo founder · Full Stack" },
    title: { es: "Gastly", en: "Gastly" },
    tagline: {
      es: "Finanzas personales diseñadas alrededor de uso diario real.",
      en: "Personal finance designed around real daily use.",
    },
    summary: {
      es: "Aplicación web y CLI para controlar transacciones, presupuestos, préstamos, cuotas, ahorro, pagos recurrentes y reportes en un solo sistema. En uso diario.",
      en: "Web app and CLI to manage transactions, budgets, loans, installments, savings, recurring payments, and reports in one system. In daily use.",
    },
    metrics: [
      {
        value: "Next.js",
        label: { es: "plataforma", en: "platform" },
      },
      { value: "Web + CLI", label: { es: "interfaces", en: "interfaces" } },
      {
        value: { es: "Diario", en: "Daily" },
        label: { es: "uso real", en: "real use" },
      },
    ],
    cover: {
      src: "/images/projects/gastly.webp",
      width: 1586,
      height: 992,
      alt: {
        es: "Repositorio de Gastly en GitHub en modo oscuro junto al panel web de finanzas personales y su CLI",
        en: "Gastly GitHub repository in dark mode alongside the personal finance web dashboard and CLI",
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
          es: "Las apps existentes requerían demasiada configuración o no representaban cómo organizo cuotas, préstamos, gastos fijos y presupuestos por categoría. Construí la herramienta que uso cada día.",
          en: "Existing apps required too much setup or did not match how I manage installments, loans, fixed expenses, and category budgets. I built the tool I use every day.",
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
            es: "Monorepo con pnpm y Turborepo: app web en Next.js 16 (App Router, Server Components y Server Actions) y CLI publicado en npm (@codigoconelmer/gastly-cli) con skill para agentes de IA.",
            en: "pnpm + Turborepo monorepo: Next.js 16 web app (App Router, Server Components, and Server Actions) and an npm-published CLI (@codigoconelmer/gastly-cli) with an AI agent skill.",
          },
          {
            es: "Supabase para base de datos y autenticación, separado entre browser, server y proxy.",
            en: "Supabase for database and authentication, split across browser, server, and proxy clients.",
          },
          {
            es: "Validación con Zod y React Hook Form, reportes con Recharts, exportación a PDF y soporte multimoneda (PEN, USD y MXN).",
            en: "Validation with Zod and React Hook Form, Recharts reporting, PDF export, and multi-currency support (PEN, USD, and MXN).",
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
        value: "Laravel + React",
        label: { es: "stack", en: "stack" },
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
