"use client";

import type { Locale } from "@/shared/i18n/config";
import { FlowDiagram, type FlowDiagramSpec } from "./flow-diagram";

/* -------------------------------------------------------------------------- */
/*  1. Stripe webhooks: slow handler + retries vs claimEvent + after()        */
/* -------------------------------------------------------------------------- */
const STRIPE_SPEC: Record<Locale, FlowDiagramSpec> = {
	es: {
		heading: "Qué pasa cuando Stripe reintenta un webhook",
		subtitle:
			"Compara procesar todo antes del 200 frente a registrar event.id, responder rápido y correr el trabajo en after().",
		nodes: ["Stripe", "POST /webhook", "stripe_events", "processEvent"],
		idleSubtitles: ["evt_1042", "Esperando", "Sin registro", "En espera"],
		idleCaption:
			"Elige un flujo para ver qué ocurre cuando un evento de pago llega a tu endpoint.",
		loop: {
			from: 1,
			to: 0,
			label: "Timeout → Stripe reintenta evt_1042",
		},
		modeA: {
			label: "Sin candado (duplica)",
			steps: [
				{
					id: "s1",
					activeNode: 1,
					activeArrows: [0],
					dimmedNodes: [2],
					nodeSubtitles: ["evt_1042", "Firma válida", "—", "Pendiente"],
					caption:
						"Stripe envía evt_1042. Tu handler valida la firma y empieza a crear la suscripción y mandar correos antes de responder.",
				},
				{
					id: "s2",
					activeNode: 3,
					activeArrows: [0, 1, 2],
					dimmedNodes: [2],
					highlightLoop: true,
					nodeSubtitles: ["Timeout", "Sin 200 aún", "—", "Corriendo..."],
					caption:
						"El trabajo tarda demasiado. Stripe corta la conexión por timeout y programa un reintento del mismo evento.",
				},
				{
					id: "s3",
					activeNode: 1,
					activeArrows: [0],
					dimmedNodes: [2],
					highlightLoop: true,
					nodeSubtitles: ["Reintento #2", "Recibe evt_1042", "—", "Ya corrió #1"],
					caption:
						"Llega el segundo intento mientras el primero ya terminó. Como no guardaste event.id, el handler lo trata como nuevo.",
				},
				{
					id: "s4",
					activeNode: 3,
					activeArrows: [0, 1, 2],
					dimmedNodes: [2],
					nodeSubtitles: ["200 OK", "Procesado x2", "—", "Duplicado (!)"],
					caption:
						"processEvent corre dos veces para el mismo pago. Si suma créditos o crea registros sin upsert, el efecto queda duplicado.",
				},
			],
		},
		modeB: {
			label: "Con event.id + after()",
			steps: [
				{
					id: "d1",
					activeNode: 2,
					activeArrows: [0, 1],
					nodeSubtitles: ["evt_1042", "Firma raw OK", "INSERT OK", "En cola"],
					caption:
						"El handler lee el body crudo con request.text(), verifica la firma e inserta evt_1042 como llave primaria en stripe_events.",
				},
				{
					id: "d2",
					activeNode: 3,
					activeArrows: [0, 1, 2],
					nodeSubtitles: ["200 rápido", "after() listo", "received", "Da acceso"],
					caption:
						"Responde 200 de inmediato y delega processEvent a after(). Cuando termina, cambia el estado de la fila a processed.",
				},
				{
					id: "d3",
					activeNode: 2,
					activeArrows: [0, 1],
					nodeSubtitles: ["Reintento #2", "200 ignorado", "on conflict", "No corre"],
					caption:
						"Si Stripe reenvía evt_1042, el INSERT choca con la llave primaria, no devuelve filas y el handler responde 200 sin volver a procesar.",
				},
			],
		},
	},
	en: {
		heading: "What happens when Stripe retries a webhook",
		subtitle:
			"Compare doing all the work before returning 200 versus recording event.id, replying fast, and running the work in after().",
		nodes: ["Stripe", "POST /webhook", "stripe_events", "processEvent"],
		idleSubtitles: ["evt_1042", "Waiting", "Empty", "Idle"],
		idleCaption:
			"Pick a flow to see what happens when a payment event hits your endpoint.",
		loop: {
			from: 1,
			to: 0,
			label: "Timeout → Stripe retries evt_1042",
		},
		modeA: {
			label: "No lock (duplicates)",
			steps: [
				{
					id: "s1",
					activeNode: 1,
					activeArrows: [0],
					dimmedNodes: [2],
					nodeSubtitles: ["evt_1042", "Sig valid", "—", "Pending"],
					caption:
						"Stripe sends evt_1042. Your handler checks the signature and starts creating the subscription and sending emails before replying.",
				},
				{
					id: "s2",
					activeNode: 3,
					activeArrows: [0, 1, 2],
					dimmedNodes: [2],
					highlightLoop: true,
					nodeSubtitles: ["Timed out", "No 200 yet", "—", "Running..."],
					caption:
						"The work takes too long. Stripe drops the connection on timeout and schedules a retry for the same event.",
				},
				{
					id: "s3",
					activeNode: 1,
					activeArrows: [0],
					dimmedNodes: [2],
					highlightLoop: true,
					nodeSubtitles: ["Retry #2", "Gets evt_1042", "—", "Run #1 done"],
					caption:
						"The retry arrives after the first attempt already finished. Without a saved event.id, the handler treats it as brand new.",
				},
				{
					id: "s4",
					activeNode: 3,
					activeArrows: [0, 1, 2],
					dimmedNodes: [2],
					nodeSubtitles: ["200 OK", "Ran twice", "—", "Duplicate (!)"],
					caption:
						"processEvent runs twice for one payment. If it adds credits or inserts rows without an upsert, the side effect happens twice.",
				},
			],
		},
		modeB: {
			label: "With event.id + after()",
			steps: [
				{
					id: "d1",
					activeNode: 2,
					activeArrows: [0, 1],
					nodeSubtitles: ["evt_1042", "Raw sig OK", "INSERT OK", "Queued"],
					caption:
						"The handler reads the raw body with request.text(), verifies the signature, and inserts evt_1042 as a primary key in stripe_events.",
				},
				{
					id: "d2",
					activeNode: 3,
					activeArrows: [0, 1, 2],
					nodeSubtitles: ["Fast 200", "after() set", "received", "Grants access"],
					caption:
						"It returns 200 right away and runs processEvent inside after(). Once done, it updates the row status to processed.",
				},
				{
					id: "d3",
					activeNode: 2,
					activeArrows: [0, 1],
					nodeSubtitles: ["Retry #2", "200 ignored", "on conflict", "Skipped"],
					caption:
						"If Stripe resends evt_1042, the INSERT hits the primary key conflict, returns no row, and the handler replies 200 without running again.",
				},
			],
		},
	},
};

export function StripeWebhookFlow({ locale }: { locale: Locale }) {
	return <FlowDiagram locale={locale} spec={STRIPE_SPEC[locale]} />;
}

/* -------------------------------------------------------------------------- */
/*  2. Server Actions: page-only auth vs auth + ownership inside the action   */
/* -------------------------------------------------------------------------- */
const SERVER_ACTION_SPEC: Record<Locale, FlowDiagramSpec> = {
	es: {
		heading: "Por qué autenticar solo en la página no protege una Server Action",
		subtitle:
			"Cualquiera puede enviar un POST directo con el ID de la action sin abrir la UI ni pasar por el redirect de la página.",
		nodes: ["POST directo", "Página /admin", "Server Action", "Base de datos"],
		idleSubtitles: ["curl / fetch", "auth() aquí", "deletePost()", "posts"],
		idleCaption:
			"Elige un caso para ver qué ocurre cuando llega un POST directo con un postId ajeno.",
		modeA: {
			label: "Auth solo en página",
			steps: [
				{
					id: "a1",
					activeNode: 0,
					activeArrows: [],
					dimmedNodes: [1],
					nodeSubtitles: ["postId ajeno", "No se ejecuta", "Sin auth()", "posts"],
					caption:
						"Alguien copia el POST desde el Network tab, cambia postId por el de otro usuario y lo envía directo a la ruta.",
				},
				{
					id: "a2",
					activeNode: 2,
					activeArrows: [0, 1],
					dimmedNodes: [1],
					nodeSubtitles: ["POST enviado", "Saltada", "Zod OK", "Esperando"],
					caption:
						"Next.js enruta el POST directo a la Server Action. El redirect('/login') de AdminPage nunca corre, y Zod solo confirma que postId es un string.",
				},
				{
					id: "a3",
					activeNode: 3,
					activeArrows: [0, 1, 2],
					dimmedNodes: [1],
					nodeSubtitles: ["200 OK", "Saltada", "Ejecutó delete", "Borrado (!)"],
					caption:
						"La base de datos borra el registro de otro usuario. La acción quedó expuesta a un IDOR aunque el formulario estuviera oculto.",
				},
			],
		},
		modeB: {
			label: "Auth + dueño en Action",
			steps: [
				{
					id: "b1",
					activeNode: 2,
					activeArrows: [0, 1],
					dimmedNodes: [1],
					nodeSubtitles: ["postId ajeno", "Saltada", "auth() + Zod", "Sin tocar"],
					caption:
						"El POST vuelve a llegar directo a la Server Action. Lo primero que corre dentro es auth() y la validación del input con Zod.",
				},
				{
					id: "b2",
					activeNode: 2,
					activeArrows: [0, 1],
					dimmedNodes: [1, 3],
					nodeSubtitles: ["403 Forbidden", "Saltada", "authorId ≠ uid", "Intacta"],
					caption:
						"La action compara post.authorId con session.user.id. Como no coinciden, lanza Forbidden y la mutación nunca llega a la base de datos.",
				},
			],
		},
	},
	en: {
		heading: "Why checking auth in the page does not protect a Server Action",
		subtitle:
			"Anyone can send a direct POST to the action endpoint without opening the UI or hitting the page redirect.",
		nodes: ["Direct POST", "/admin page", "Server Action", "Database"],
		idleSubtitles: ["curl / fetch", "auth() here", "deletePost()", "posts"],
		idleCaption:
			"Pick a case to see what happens when a direct POST arrives with another user's postId.",
		modeA: {
			label: "Page-only auth",
			steps: [
				{
					id: "a1",
					activeNode: 0,
					activeArrows: [],
					dimmedNodes: [1],
					nodeSubtitles: ["Other postId", "Never runs", "No auth()", "posts"],
					caption:
						"Someone copies the POST from the Network tab, swaps postId for another user's record, and sends it straight to the route.",
				},
				{
					id: "a2",
					activeNode: 2,
					activeArrows: [0, 1],
					dimmedNodes: [1],
					nodeSubtitles: ["POST sent", "Bypassed", "Zod passes", "Waiting"],
					caption:
						"Next.js routes the POST straight into the Server Action. AdminPage never runs, and Zod only checks that postId is a non-empty string.",
				},
				{
					id: "a3",
					activeNode: 3,
					activeArrows: [0, 1, 2],
					dimmedNodes: [1],
					nodeSubtitles: ["200 OK", "Bypassed", "Ran delete", "Deleted (!)"],
					caption:
						"The database deletes someone else's post. Hiding the form in the UI did not stop the direct request.",
				},
			],
		},
		modeB: {
			label: "Auth + owner in Action",
			steps: [
				{
					id: "b1",
					activeNode: 2,
					activeArrows: [0, 1],
					dimmedNodes: [1],
					nodeSubtitles: ["Other postId", "Bypassed", "auth() + Zod", "Untouched"],
					caption:
						"The POST still skips the page and hits the Server Action directly. Inside the action, auth() and Zod run before any write.",
				},
				{
					id: "b2",
					activeNode: 2,
					activeArrows: [0, 1],
					dimmedNodes: [1, 3],
					nodeSubtitles: ["403 Forbidden", "Bypassed", "authorId ≠ uid", "Safe"],
					caption:
						"The action checks post.authorId against session.user.id. They do not match, so it throws Forbidden before touching the database.",
				},
			],
		},
	},
};

export function ServerActionFlow({ locale }: { locale: Locale }) {
	return <FlowDiagram locale={locale} spec={SERVER_ACTION_SPEC[locale]} />;
}

/* -------------------------------------------------------------------------- */
/*  3. Supabase RLS: view/definer bypassing RLS vs security_invoker + policy  */
/* -------------------------------------------------------------------------- */
const SUPABASE_RLS_SPEC: Record<Locale, FlowDiagramSpec> = {
	es: {
		heading: "Cómo una vista o función se salta las policies de RLS",
		subtitle:
			"La publishable key siempre es pública. Lo que protege tus filas es si la consulta corre con los permisos del usuario o del dueño de la tabla.",
		nodes: ["Navegador", "PostgREST", "Vista / RPC", "transactions"],
		idleSubtitles: ["publishable key", "JWT usuario A", "monthly_totals", "RLS activo"],
		idleCaption:
			"Elige un caso para ver qué filas devuelve Supabase cuando el usuario A consulta la vista.",
		modeA: {
			label: "Vista por defecto (filtra todo)",
			steps: [
				{
					id: "r1",
					activeNode: 1,
					activeArrows: [0],
					nodeSubtitles: ["Usuario A", "JWT válido", "Dueño: postgres", "RLS activo"],
					caption:
						"El navegador consulta monthly_totals con la publishable key y el token del usuario A.",
				},
				{
					id: "r2",
					activeNode: 2,
					activeArrows: [0, 1],
					nodeSubtitles: ["Usuario A", "Pasa a vista", "Corre: postgres", "RLS ignorado"],
					caption:
						"Por defecto, Postgres ejecuta la vista con los permisos de quien la creó (postgres), no con los del usuario que consulta.",
				},
				{
					id: "r3",
					activeNode: 3,
					activeArrows: [0, 1, 2],
					nodeSubtitles: ["Ve filas A+B (!)", "200 OK", "Sin filtro RLS", "Todas las filas"],
					caption:
						"Como postgres se salta RLS, la vista devuelve los totales de todos los usuarios aunque la tabla tenga policies estrictas.",
				},
			],
		},
		modeB: {
			label: "Con security_invoker",
			steps: [
				{
					id: "s1",
					activeNode: 2,
					activeArrows: [0, 1],
					nodeSubtitles: ["Usuario A", "JWT usuario A", "security_invoker", "RLS activo"],
					caption:
						"Con security_invoker = true, la vista conserva la identidad del usuario A al consultar la tabla subyacente.",
				},
				{
					id: "s2",
					activeNode: 3,
					activeArrows: [0, 1, 2],
					nodeSubtitles: ["Solo filas A", "200 OK", "Policy SELECT", "auth.uid() = A"],
					caption:
						"Postgres evalúa la policy transactions_select_own sobre transactions y devuelve únicamente las filas del usuario A.",
				},
			],
		},
	},
	en: {
		heading: "How a view or function bypasses RLS policies",
		subtitle:
			"The publishable key is always public. What protects your rows is whether the query runs as the caller or as the table owner.",
		nodes: ["Browser", "PostgREST", "View / RPC", "transactions"],
		idleSubtitles: ["publishable key", "User A JWT", "monthly_totals", "RLS enabled"],
		idleCaption:
			"Pick a case to see which rows Supabase returns when user A queries the view.",
		modeA: {
			label: "Default view (leaks all)",
			steps: [
				{
					id: "r1",
					activeNode: 1,
					activeArrows: [0],
					nodeSubtitles: ["User A", "Valid JWT", "Owner: postgres", "RLS enabled"],
					caption:
						"The browser queries monthly_totals using the publishable key and user A's session token.",
				},
				{
					id: "r2",
					activeNode: 2,
					activeArrows: [0, 1],
					nodeSubtitles: ["User A", "Calls view", "Runs: postgres", "RLS skipped"],
					caption:
						"By default, Postgres runs the view with the creator's privileges (postgres) instead of the caller's role.",
				},
				{
					id: "r3",
					activeNode: 3,
					activeArrows: [0, 1, 2],
					nodeSubtitles: ["Sees A + B (!)", "200 OK", "No RLS filter", "All rows"],
					caption:
						"Because postgres bypasses RLS, the view returns totals for every user even though the underlying table has policies.",
				},
			],
		},
		modeB: {
			label: "With security_invoker",
			steps: [
				{
					id: "s1",
					activeNode: 2,
					activeArrows: [0, 1],
					nodeSubtitles: ["User A", "User A JWT", "security_invoker", "RLS enabled"],
					caption:
						"With security_invoker = true, the view keeps user A's identity when reading from the underlying table.",
				},
				{
					id: "s2",
					activeNode: 3,
					activeArrows: [0, 1, 2],
					nodeSubtitles: ["Only A rows", "200 OK", "SELECT policy", "auth.uid() = A"],
					caption:
						"Postgres evaluates transactions_select_own on transactions and returns only user A's rows.",
				},
			],
		},
	},
};

export function SupabaseRlsFlow({ locale }: { locale: Locale }) {
	return <FlowDiagram locale={locale} spec={SUPABASE_RLS_SPEC[locale]} />;
}

/* -------------------------------------------------------------------------- */
/*  4. Agent ignores instructions: CLAUDE.md only vs PreToolUse hook / deny   */
/* -------------------------------------------------------------------------- */
const AGENT_RULES_SPEC: Record<Locale, FlowDiagramSpec> = {
	es: {
		heading: "Instrucción en CLAUDE.md vs regla dura en un hook",
		subtitle:
			"El modelo decide qué hacer con el contexto; el arnés ejecuta hooks y reglas deny siempre, sin negociar.",
		nodes: ["CLAUDE.md", "Modelo", "PreToolUse", "Bash / Tool"],
		idleSubtitles: ["Contexto", "Genera acción", "Hook / deny", "drop table"],
		idleCaption:
			"Elige una configuración para ver qué pasa cuando el agente intenta correr un comando prohibido.",
		modeA: {
			label: "Solo en CLAUDE.md",
			steps: [
				{
					id: "c1",
					activeNode: 1,
					activeArrows: [0],
					dimmedNodes: [2],
					nodeSubtitles: ["300+ líneas", "Contexto largo", "Sin hook", "En espera"],
					caption:
						"La regla entra como texto junto con el resto del historial. En sesiones largas o después de compactar, compite por atención.",
				},
				{
					id: "c2",
					activeNode: 1,
					activeArrows: [0],
					dimmedNodes: [2],
					nodeSubtitles: ["No determinista", "Pide Bash", "Sin hook", "drop table"],
					caption:
						"El modelo igual propone ejecutar el comando prohibido porque nada en el arnés impide emitir esa llamada.",
				},
				{
					id: "c3",
					activeNode: 3,
					activeArrows: [0, 1, 2],
					dimmedNodes: [2],
					nodeSubtitles: ["Ignorada", "Ejecutó", "Sin hook", "Corrió (!)"],
					caption:
						"Sin una regla deny ni un hook PreToolUse, el comando llega a la herramienta y se ejecuta.",
				},
			],
		},
		modeB: {
			label: "Con hook PreToolUse",
			steps: [
				{
					id: "h1",
					activeNode: 1,
					activeArrows: [0],
					nodeSubtitles: ["Corto", "Pide Bash", "Activo", "En espera"],
					caption:
						"Aunque el modelo proponga el comando prohibido, el arnés intercepta la llamada antes de abrir Bash.",
				},
				{
					id: "h2",
					activeNode: 2,
					activeArrows: [0, 1],
					dimmedNodes: [3],
					nodeSubtitles: ["Corto", "Recibe stderr", "exit 2", "Bloqueado"],
					caption:
						"El hook detecta «drop table», sale con exit 2 y devuelve el motivo por stderr al agente. El comando nunca se ejecuta.",
				},
			],
		},
	},
	en: {
		heading: "Rule in CLAUDE.md vs hard check in a hook",
		subtitle:
			"The model chooses how to weigh context; the harness always runs hooks and deny rules before a tool executes.",
		nodes: ["CLAUDE.md", "Model", "PreToolUse", "Bash / Tool"],
		idleSubtitles: ["Context", "Picks tool", "Hook / deny", "drop table"],
		idleCaption:
			"Pick a setup to see what happens when the agent tries to run a forbidden command.",
		modeA: {
			label: "CLAUDE.md only",
			steps: [
				{
					id: "c1",
					activeNode: 1,
					activeArrows: [0],
					dimmedNodes: [2],
					nodeSubtitles: ["300+ lines", "Long context", "No hook", "Idle"],
					caption:
						"Your rule loads as plain text alongside the rest of the session. As context grows or compacts, it competes for attention.",
				},
				{
					id: "c2",
					activeNode: 1,
					activeArrows: [0],
					dimmedNodes: [2],
					nodeSubtitles: ["Probabilistic", "Calls Bash", "No hook", "drop table"],
					caption:
						"The model still decides to emit the forbidden command because nothing in the harness blocks the call.",
				},
				{
					id: "c3",
					activeNode: 3,
					activeArrows: [0, 1, 2],
					dimmedNodes: [2],
					nodeSubtitles: ["Ignored", "Executed", "No hook", "Ran (!)"],
					caption:
						"With no deny rule and no PreToolUse hook in place, the tool runs the command.",
				},
			],
		},
		modeB: {
			label: "With PreToolUse hook",
			steps: [
				{
					id: "h1",
					activeNode: 1,
					activeArrows: [0],
					nodeSubtitles: ["Short", "Calls Bash", "Active", "Waiting"],
					caption:
						"Even if the model emits the forbidden command, the harness intercepts the tool call before Bash runs.",
				},
				{
					id: "h2",
					activeNode: 2,
					activeArrows: [0, 1],
					dimmedNodes: [3],
					nodeSubtitles: ["Short", "Reads stderr", "exit 2", "Blocked"],
					caption:
						"The hook matches \"drop table\", exits with code 2, and sends the reason back on stderr. The command never runs.",
				},
			],
		},
	},
};

export function AgentRulesFlow({ locale }: { locale: Locale }) {
	return <FlowDiagram locale={locale} spec={AGENT_RULES_SPEC[locale]} />;
}

/* -------------------------------------------------------------------------- */
/*  5. Postgres unused index: lower(email) Seq Scan vs expression Index Scan  */
/* -------------------------------------------------------------------------- */
const POSTGRES_INDEX_SPEC: Record<Locale, FlowDiagramSpec> = {
	es: {
		heading: "Por qué Postgres ignora tu índice cuando envuelves la columna",
		subtitle:
			"El índice btree ordena email tal cual. Si el WHERE aplica lower(email), el planner no puede buscar ahí.",
		nodes: ["Consulta SQL", "Planner", "Índice btree", "Tabla users"],
		idleSubtitles: ["WHERE ...", "Elige plan", "users_email_idx", "1M filas"],
		idleCaption:
			"Elige una consulta para ver si el planner usa el índice o recorre la tabla completa.",
		modeA: {
			label: "Con lower(email)",
			steps: [
				{
					id: "p1",
					activeNode: 1,
					activeArrows: [0],
					dimmedNodes: [2],
					nodeSubtitles: ["lower(email)", "No coincide", "Ordena: email", "1M filas"],
					caption:
						"La consulta filtra por lower(email), pero users_email_idx guarda los valores originales de email. El planner lo descarta.",
				},
				{
					id: "p2",
					activeNode: 3,
					activeArrows: [0, 1, 2],
					dimmedNodes: [2],
					nodeSubtitles: ["lower(email)", "Seq Scan", "Ignorado", "Lee 1M filas"],
					caption:
						"Postgres cae en un Seq Scan: recorre toda la tabla, calcula lower(email) fila por fila y descarta casi todo.",
				},
			],
		},
		modeB: {
			label: "Índice en lower(email)",
			steps: [
				{
					id: "i1",
					activeNode: 2,
					activeArrows: [0, 1],
					nodeSubtitles: ["lower(email)", "Index Scan", "Coincide", "Sin recorrer"],
					caption:
						"Con un índice sobre lower(email) (o comparando la columna sin función), la expresión coincide con el árbol btree.",
				},
				{
					id: "i2",
					activeNode: 3,
					activeArrows: [0, 1, 2],
					nodeSubtitles: ["lower(email)", "Index Scan", "Salto directo", "1 fila leída"],
					caption:
						"El planner va directo a la entrada en el btree y lee solo la página de la fila que coincide, sin barrer el millón de registros.",
				},
			],
		},
	},
	en: {
		heading: "Why Postgres ignores your index when you wrap the column",
		subtitle:
			"The btree index stores raw email values. When WHERE wraps the column in lower(email), the planner cannot look it up there.",
		nodes: ["SQL query", "Planner", "Btree index", "users table"],
		idleSubtitles: ["WHERE ...", "Picks plan", "users_email_idx", "1M rows"],
		idleCaption:
			"Pick a query to see whether the planner uses the index or scans the whole table.",
		modeA: {
			label: "With lower(email)",
			steps: [
				{
					id: "p1",
					activeNode: 1,
					activeArrows: [0],
					dimmedNodes: [2],
					nodeSubtitles: ["lower(email)", "No match", "Indexed: email", "1M rows"],
					caption:
						"The query filters on lower(email), while users_email_idx indexes the raw email column. The planner rules the index out.",
				},
				{
					id: "p2",
					activeNode: 3,
					activeArrows: [0, 1, 2],
					dimmedNodes: [2],
					nodeSubtitles: ["lower(email)", "Seq Scan", "Skipped", "Reads 1M rows"],
					caption:
						"Postgres falls back to a Seq Scan, reading the entire table, evaluating lower(email) on every row, and discarding the rest.",
				},
			],
		},
		modeB: {
			label: "Index on lower(email)",
			steps: [
				{
					id: "i1",
					activeNode: 2,
					activeArrows: [0, 1],
					nodeSubtitles: ["lower(email)", "Index Scan", "Matches expr", "Not scanned"],
					caption:
						"With an expression index on lower(email) (or by comparing the column directly), the predicate matches the btree order.",
				},
				{
					id: "i2",
					activeNode: 3,
					activeArrows: [0, 1, 2],
					nodeSubtitles: ["lower(email)", "Index Scan", "Direct lookup", "1 row read"],
					caption:
						"The planner jumps straight to the matching entry in the btree and fetches only that row's page instead of scanning a million rows.",
				},
			],
		},
	},
};

export function PostgresIndexFlow({ locale }: { locale: Locale }) {
	return <FlowDiagram locale={locale} spec={POSTGRES_INDEX_SPEC[locale]} />;
}

/* -------------------------------------------------------------------------- */
/*  6. Rate limit: per-instance Map vs one atomic counter in Postgres         */
/* -------------------------------------------------------------------------- */
const RATE_LIMIT_SPEC: Record<Locale, FlowDiagramSpec> = {
	es: {
		heading: "Por qué un rate limit en memoria deja pasar más de lo que dice el código",
		subtitle:
			"Cada instancia serverless tiene su propio Map. Si el tráfico se reparte entre varias, ninguna ve el total.",
		nodes: ["Peticiones", "Instancias", "Contador", "Formulario"],
		idleSubtitles: ["8 POST / hora", "A y B", "Límite: 5", "Envía correo"],
		idleCaption:
			"Elige un caso para ver qué pasa cuando la misma IP manda 8 peticiones con un límite de 5 por hora.",
		modeA: {
			label: "Map en memoria",
			steps: [
				{
					id: "a1",
					activeNode: 0,
					activeArrows: [],
					nodeSubtitles: ["8 POST / hora", "A y B", "Map por instancia", "Límite: 5"],
					caption:
						"Una misma IP envía 8 peticiones en una hora. El código dice máximo 5, y cada instancia guarda su conteo en un Map propio.",
				},
				{
					id: "a2",
					activeNode: 1,
					activeArrows: [0],
					nodeSubtitles: ["8 POST / hora", "Reparte", "A: 4 · B: 4", "Límite: 5"],
					caption:
						"Vercel escala y reparte las peticiones entre dos instancias. Cada una cuenta 4 y ninguna tiene idea de lo que recibió la otra.",
				},
				{
					id: "a3",
					activeNode: 3,
					activeArrows: [0, 1, 2],
					nodeSubtitles: ["8 POST / hora", "Reparte", "Nadie llega a 5", "8 correos (!)"],
					caption:
						"Las 8 pasan. El límite existe en el código, pero el estado está partido en pedazos y nunca se alcanza.",
				},
			],
		},
		modeB: {
			label: "Contador en Postgres",
			steps: [
				{
					id: "b1",
					activeNode: 1,
					activeArrows: [0],
					nodeSubtitles: ["8 POST / hora", "A y B", "consume_rate_limit", "Límite: 5"],
					caption:
						"El mismo tráfico llega a las mismas dos instancias, pero ahora cada una llama a la función consume_rate_limit antes de hacer nada.",
				},
				{
					id: "b2",
					activeNode: 2,
					activeArrows: [0, 1],
					nodeSubtitles: ["8 POST / hora", "A y B", "Una fila: hits 8", "Límite: 5"],
					caption:
						"Las dos instancias suman sobre la misma fila con un upsert atómico. Da igual quién atienda: el conteo es uno solo.",
				},
				{
					id: "b3",
					activeNode: 3,
					activeArrows: [0, 1, 2],
					dimmedNodes: [1],
					nodeSubtitles: ["8 POST / hora", "A y B", "hits > 5: false", "5 correos"],
					caption:
						"Las primeras 5 reciben true y siguen. Las otras 3 reciben false y el formulario responde sin enviar nada.",
				},
			],
		},
	},
	en: {
		heading: "Why an in-memory rate limit lets through more than the code says",
		subtitle:
			"Each serverless instance has its own Map. When traffic is split across several, none of them sees the total.",
		nodes: ["Requests", "Instances", "Counter", "Form"],
		idleSubtitles: ["8 POST / hour", "A and B", "Limit: 5", "Sends email"],
		idleCaption:
			"Pick a case to see what happens when the same IP sends 8 requests against a limit of 5 per hour.",
		modeA: {
			label: "In-memory Map",
			steps: [
				{
					id: "a1",
					activeNode: 0,
					activeArrows: [],
					nodeSubtitles: ["8 POST / hour", "A and B", "Map per instance", "Limit: 5"],
					caption:
						"One IP sends 8 requests in an hour. The code says 5 at most, and each instance keeps its count in its own Map.",
				},
				{
					id: "a2",
					activeNode: 1,
					activeArrows: [0],
					nodeSubtitles: ["8 POST / hour", "Split", "A: 4 · B: 4", "Limit: 5"],
					caption:
						"Vercel scales out and splits the requests across two instances. Each one counts 4 and has no idea what the other received.",
				},
				{
					id: "a3",
					activeNode: 3,
					activeArrows: [0, 1, 2],
					nodeSubtitles: ["8 POST / hour", "Split", "Nobody hits 5", "8 emails (!)"],
					caption:
						"All 8 go through. The limit exists in the code, but the state is split into pieces and never reaches it.",
				},
			],
		},
		modeB: {
			label: "Postgres counter",
			steps: [
				{
					id: "b1",
					activeNode: 1,
					activeArrows: [0],
					nodeSubtitles: ["8 POST / hour", "A and B", "consume_rate_limit", "Limit: 5"],
					caption:
						"The same traffic hits the same two instances, but now each one calls the consume_rate_limit function before doing anything else.",
				},
				{
					id: "b2",
					activeNode: 2,
					activeArrows: [0, 1],
					nodeSubtitles: ["8 POST / hour", "A and B", "One row: hits 8", "Limit: 5"],
					caption:
						"Both instances add to the same row with an atomic upsert. It does not matter who serves the request: there is only one count.",
				},
				{
					id: "b3",
					activeNode: 3,
					activeArrows: [0, 1, 2],
					dimmedNodes: [1],
					nodeSubtitles: ["8 POST / hour", "A and B", "hits > 5: false", "5 emails"],
					caption:
						"The first 5 get true and continue. The other 3 get false and the form answers without sending anything.",
				},
			],
		},
	},
};

export function RateLimitFlow({ locale }: { locale: Locale }) {
	return <FlowDiagram locale={locale} spec={RATE_LIMIT_SPEC[locale]} />;
}
