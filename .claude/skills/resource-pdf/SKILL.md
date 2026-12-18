---
name: resource-pdf
description: Design, build or redesign the downloadable PDFs of this portfolio's Recursos section (cheatsheets, command references, quick guides, checklists) in the site's visual style, and register them on the home page. Use it whenever the user asks for a new resource, cheatsheet or "guía en PDF", wants to update or fix the content or design of an existing one (e.g. "haz un recurso de Docker", "actualiza el PDF de Claude Code", "estos PDFs se ven mal"), even if they don't say "skill" or "PDF".
---

# resource-pdf

Builds A4 PDFs from HTML. Does not commit.

| What | Where |
|---|---|
| Source of truth (edit this, never the PDF) | `content/resources/<slug>.html` |
| Shared styles and fonts | `content/resources/cheatsheet.css`, `content/resources/fonts/` |
| Published file | `public/resources/<slug>.pdf` |
| Card on the home page | `src/features/portfolio/data/resources.ts` |
| Render and layout check | `.claude/skills/resource-pdf/scripts/render.py` |

Needs Google Chrome, `pdfinfo` and `pdftoppm` (poppler).

## Content first

A cheatsheet is only worth downloading if every line works when typed. Verify commands, flags, shortcuts and config keys before writing them, in this order. Drop what you cannot verify, and say in the final report what stayed unchecked. Note the version covered in the hero.

1. **Context7 first** for any library, framework, CLI or cloud service. Call `resolve-library-id` (for example `Docker`, `Docker Compose`), then `query-docs` with one narrow question per call, passing `language` when it applies. Context7 beats memory and web search because training data goes stale. If it has no match or errors, say so in the report.
2. **`/modern-web-guidance`** when the topic is HTML, CSS or client-side JavaScript (dialogs, popovers, container queries, view transitions, forms, accessibility, Core Web Vitals and similar). Run it before writing any web-platform entry.
3. **The installed CLI** (`<tool> --help`, `<tool> <command> --help`) to confirm that each flag exists in the version you are documenting. This checks the flag, not what the command does: Context7 covers that. In zsh, loop over flags with `${=var}` or the list is not split.

- Written in Spanish; code and product names stay as they are.
- Select, don't dump: what someone looks up while working. Descriptions fit in one or two lines.
- Group into numbered sections (`01`, `02`...) ordered from daily use to occasional.
- Close with what a list of commands can't give: a recommended workflow, common errors with their fix, one or two tips.

When redesigning an existing PDF with no HTML source, extract its text (`pdftotext -layout`) and treat it as an unverified draft.

## Cheatsheet vs checklist

- **`kind: "cheatsheet"`** — one tool, language or framework. Focus on commands, shortcuts, flags and config keys verified with Context7 or the CLI. Reference: `opencode-cheatsheet.html`, `git-cheatsheet.html`.
- **`kind: "checklist"`** — one critical moment (reviewing AI code, launching to production, publishing an API or mobile app). Keep it **stack-agnostic** unless the user asks for a specific stack; use `.row.wide` + `.key.text` rows, close with a practical verification workflow or prompt, and run the prose through `humanizer`. Reference: `ai-code-review-checklist.html`.

## Layout

Aim for 2 pages, two columns each. Start from this skeleton; `opencode-cheatsheet.html` shows every component in use.

```html
<!doctype html>
<html lang="es"><head><meta charset="utf-8"><title>NAME: guía de comandos · elmerjacobo.dev</title><link rel="stylesheet" href="cheatsheet.css"></head>
<body>
<div class="page">
  <header class="hero"><div class="top"><span>[ Referencia rápida · VERSION · Español ]</span><span>elmerjacobo.dev</span></div><h1>NAME</h1><p>One line on what is inside.</p></header>
  <div class="cols">
    <div class="col">
      <section><h2><i>01</i>Section</h2>
        <div class="row"><span class="key">cmd</span><span>What it does, with <code>inline code</code></span></div>
      </section>
    </div>
    <div class="col">
      <section>...</section>
      <div class="tip"><small>Tip</small><b>Title</b><p>Text.</p></div>
    </div>
  </div>
  <footer><span>NAME · Cheatsheet</span><span><a href="https://elmerjacobo.dev">elmerjacobo.dev</a> · 1 / 2</span></footer>
</div>
<div class="page">
  <div class="strip"><span>[ NAME ]</span><span>elmerjacobo.dev</span></div>
  <div class="cols">...</div>
  <footer>...</footer>
</div>
</body></html>
```

| Component | Use for |
|---|---|
| `.row` | Short key (up to about 16 characters) beside its description |
| `.row.wide` | Long key above its description |
| `.keyset` > `.key` | Several keys sharing one description |
| `.key.text` | A prose label, such as the name of a common error |
| `h3`, `.group` | Subsections inside a section |
| `.fine` | A small note under a heading or list |
| `.step` | A numbered workflow, with the keys used in `.keys` |
| `pre` (`<i>` highlights) | A short code sample |
| `.tip` | Black callout; after a section it sticks to the column bottom |
| `.hero .facts` | Optional bordered chips under the hero text |
| `body.roomy` | Larger scale for a shorter guide that would leave the page empty |

The style comes from `DESIGN.md`: Sora and Geist Mono, ink, chalk and bone, square corners, hairline rules. Add a class to `cheatsheet.css` only when no component fits, and re-render the other resources afterwards because they share it.

## Render and check

From the repo root, with previews in the session scratchpad:

```bash
python3 .claude/skills/resource-pdf/scripts/render.py <slug> --out <scratchpad>/resources
```

The script reports page count, `sizeKb`, free space per column, and fails on clipped columns, wrapped keys, elements wider than their column or missing fonts. Pages hide overflow, so clipped text never shows up as an extra page.

Then **Read every preview PNG**. The script can't judge balance: look for a column that ends far above its neighbour, a heading stranded at the bottom, or a page that feels crammed. Fix by moving whole sections between columns, trimming content, or switching `roomy` on or off. If letter spacing looks odd, check a 250 dpi crop before changing CSS; it is usually the preview resolution.

When it looks right, run the same command with `--publish`.

## Register it

In `resources.ts`, add or update the entry: `slug`, `kind` (`"cheatsheet"` or `"checklist"`), `category`, `title` and `description` in `es` and `en`, 3-4 `tags`, `file: "/resources/<slug>.pdf"`, and the `sizeKb` and `pages` the script printed. The description only promises sections the PDF actually has.

Run `pnpm lint && pnpm exec tsc --noEmit`. The user keeps their own dev server; do not start one.

## Several resources

When redesigning more than one, finish one and get the user's approval on the design before doing the rest.

## Report

In a few lines: files changed, pages and size, the preview path, and which facts could not be verified.
