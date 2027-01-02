---
version: 4.1.0
name: Elmer Jacobo Portfolio Design System
description: Dark-default editorial/technical visual system with restrained concentric radii, Geist Pixel, Sans and Mono, near-neutral ink + ochre palette, and Framer Motion reveals.
colors:
  primary: "#F4B740"
  accent: "{colors.primary}"
  accent-fill: "{colors.primary}"
  ochre-500: "{colors.primary}"
  ochre-800: "#8A5A00"
  ink-950: "#131312"
  ink-900: "#1D1D1B"
  ink-850: "#262623"
  ink-800: "#30302C"
  ink-700: "#3A3A35"
  ink-600: "#615F57"
  chalk-50: "#F6F4EE"
  chalk-200: "#CBC8BF"
  chalk-400: "#A5A299"
  chalk-600: "#5F5B53"
  canvas: "{colors.ink-950}"
  surface-inset: "{colors.ink-900}"
  surface: "{colors.ink-850}"
  surface-raised: "{colors.ink-800}"
  rule: "{colors.ink-700}"
  rule-strong: "{colors.ink-600}"
  outline: "{colors.ink-600}"
  text: "{colors.chalk-50}"
  text-secondary: "{colors.chalk-200}"
  text-muted: "{colors.chalk-400}"
  text-dim: "{colors.chalk-400}"
  on-accent: "{colors.ink-950}"
  scrim: "{colors.ink-950}"
  alert-500: "#F07B6E"
  tone-sea: "#3DBFA8"
  tone-red-ochre: "#E8563A"
  tone-blueprint: "#62B2E0"
  tone-moss: "#A8BC58"
  tone-rose: "#E29AAE"
  tone-paper: "#D8CBB2"
  hill-shade: "#2B3320"
  hill: "#46532E"
  hill-light: "#6F7F3E"
  hill-tree: "#1E2618"
  canvas-light: "#F6F5F2"
  surface-inset-light: "#FFFFFF"
  surface-light: "#F1EFEA"
  surface-raised-light: "#ECEAE4"
  rule-light: "#D5D1C7"
  rule-strong-light: "#857F74"
  outline-light: "#7C776C"
  text-light: "#131312"
  text-secondary-light: "#45423B"
  text-muted-light: "{colors.chalk-600}"
  accent-light: "{colors.ochre-800}"
  accent-fill-light: "{colors.ochre-500}"
  on-accent-light: "{colors.ink-950}"
  hill-shade-light: "#93A565"
  hill-light-theme: "#AEBD7C"
  hill-light-light: "#C9D49D"
  hill-tree-light: "#66783F"
  alert-500-light: "#B3301F"
rounded:
  md: 6px
  lg: 8px
  xl: 12px
  2xl: 16px
  full: 9999px
---

## Overview

The Elmer Jacobo portfolio is the personal home of the **Eskala** brand and uses its "Ocre" palette in a **dark-default modern editorial/technical system**: a near-neutral ink canvas (`#131312`), surface steps (`#1D1D1B`, `#262623`, `#30302C`), warm off-white typography (`#F6F4EE`), and a single ochre signal (`#F4B740`). An explicit light theme (`html.light`) preserves the same semantic structure, typography, and geometry. Downloadable PDF cheatsheets, share images, and emails use the same palette.

## Color System

- **One accent:** ochre marks the primary action, the selection, and short labels. Surfaces stay near-neutral and are never tinted with it.
- **`accent` vs `accent-fill`:** `accent-fill` is always `#F4B740` with dark text on it. `accent` is for text, icons, and data graphics; on light it becomes `#8A5A00`, because plain ochre is unreadable there. The brand mark keeps `accent-fill` in both themes.
- **Project tones:** each personal project owns one `tone-*` color and one pixel drawing (`tone` and `pattern` in `projects.ts`). They appear only as the dithered texture behind its cover (`DitherField`), never as a flat fill and never on site chrome.
- **No ochre field:** no page section uses `accent-fill` as its background. On the near-black canvas a full ochre surface reads as a warning sign. Large ochre stays in the last Process step and the open mobile menu; elsewhere it is one small bright element per section.
- **Charts:** data is drawn in countable pixels, never in smooth bars. A month is a pile where each square is a fixed number of contributions, and languages are a strip where each square is 1%; the legend always says what a square is worth. The series is neutral (`outline`, `text-dim`) and only the active month or leading item takes the accent. Piles and strips use `accent-fill` in both themes, because `accent` turns brown in large areas on light and every value is also written next to its drawing. The contribution calendar is the exception: its scale is one hue, in `accent`. Labels are `u-label` HTML text, not SVG text, so they stay readable on phones.
- **Errors:** `alert-500` is for form errors only.
- **No glows:** no gradients, ambient washes, or colored shadows behind content. The only gradient left is the neutral media scrim.
- **Page grid:** the canvas carries one square `--spacing-grid-dot` dot every `--spacing-grid-cell`, in the text color at 7%. It is a flat texture on `html` only: cards and other surfaces stay solid, and it never gets stronger than that.

## The Climb

The brand is about getting better, and the home page tells it as a story a visitor reads at first sight, in pixel scenes on the grid of the display font. The mountain is **Cerro La Botica**, the hill of the author's home town, traced from their own photo. `src/shared/lib/la-botica.ts` draws it once for the hero, the contact section and the home share image; never draw another mountain.

1. **Hero (`climb-scene.ts`):** two people roped together climb La Botica to an ochre flag. They are the client and the author, as the copy next to them says. An abstract staircase was tried here and nobody could tell what it was.
2. **Process:** the four steps climb in the order the work happens; the surfaces get lighter and delivery is ochre. Two columns on tablet; on phone a stack where each step is wider than the one before, centered, so the step shows on both sides. Steps are allowed here because their labels explain them.
3. **Contact (`summit-scene.ts`):** both people are at the flag, on the summit of the same hill, which dissolves into the section's `surface`. The form is the one panel (`surface-inset`) and the channels are open rows split by hairlines, so dark and light carry the same weight.
4. **Story (`story-scenes.ts`, `/about`):** every chapter opens with one stretch of the hill, each higher than the last: the year without a job is the flat shoulder, today is the summit, and the last chapter goes back down to rope up with someone who starts. The photos keep their paper prints.

The flag is the only ochre in each scene. The hill uses the four `hill-*` greens, with their own values on light; green never leaves these drawings.

## Pixel Texture

Project covers stand on ordered dithering drawn on the grid of the display font. The drawing says what the product is about: steps for savings, disk rings, board columns, lines of text, plan blocks, arches. It is dense at the bottom and dissolves towards the copy, and the cover bleeds off the card so about a quarter of the drawing stays visible. Project cards carry title, client, tagline and actions; metrics and stack live in the detail dialog. All cards share one size: three columns on desktop, two on tablet.

## Concentric Radius Hierarchy

Corners follow a restrained, concentric precision scale — never `rounded-full` pills on buttons or cards:

- **`rounded-2xl` (16px):** Modals (`CaseStudyDialog`, `CommandPalette`, Cal booking), major cards & panels (`ProjectCard`, the featured `PostCard`, the `Contact` form), `MediaPlate` frames, and the `About` portrait.
- **`rounded-xl` (12px):** Nested containers inside cards (metric strips, form inputs, search bars, `ChannelRow`, code blocks, `TableOfContents`, `Callout`, cheatsheet tips, toasts).
- **`rounded-lg` (8px):** Buttons, CTAs (`ArrowLink`, submit, details, download), nav links, theme/locale/search controls, `Pill` availability badge, category filters, FAQ toggle buttons.
- **`rounded-md` (6px):** Compact metadata tags (tech stack chips, language badges, `<kbd>` keys, inline command tokens, code copy buttons).
- **`rounded-full` (9999px):** Reserved strictly for circular 6px–8px status dots.

## Story Photos

- The `/about` story shows its photos straight, with no frame, and `pixel-corners` (the stepped corners of the app icon), so they sit on the same grid as the pixel scenes. The caption goes below in secondary text.
- One photo fills the reading column. Two photos after the same paragraph go side by side as then and now, stacked on mobile.
- This treatment is only for personal memories; project and product media keep `MediaPlate`.

## Border Discipline

- Major sections separate with a single top `border-t border-rule` on `<section>`.
- Every one-line field is 44px tall, like an `md` button. Forms use `Field`; lists use `SearchField`, full width, with its `FilterList` on the next line. Never write a field by hand.
- Form fields and search boxes use `border-field`, the only border with 3:1 contrast on every surface (WCAG 1.4.11). `rule` and `rule-strong` are decorative.
- `SectionHeader` sits cleanly in whitespace without a redundant horizontal rule beneath it.
- Internal pages open with `PageHeader`: a link one level up, optional metadata, the title, and the lead stacked below it, all on the content's left edge (column 2 on desktop) and without a section number.
- Services and the FAQ are open rows separated by hairlines. Services shows everything without a click: title, what it is, what it includes and the usual weeks on a scale shared by all rows. Only the FAQ opens in place.
- Experience groups work by company: a company with one product is a feature with its cover, a company with several is a heading over a grid of cards. Cards open with a pixel scene of what the product does (`PixelScene`, drawn in `pixel-scenes.ts` on the grid of the display font). Each shows one fact; summary, stack and the other metrics live in the detail dialog. The grid has four columns on desktop and two on tablet, with Geist Sans `h3` titles. Cards in both sections use `sm` buttons on one line: the details plus one link, the live product or else the code. Use a card only when the content is a separate object.
- Resource cards follow the Experience cards: a 24×24 drawing of the topic (`resource-scenes.ts`) on `surface`, then the title, the facts and `Descargar`, inside one soft `rule` border. Do not show pages of the PDF: at card size the text is unreadable and the black header outweighs everything else. The title link covers the card. Titles are Geist Sans `h3`.
- The blog index opens with the newest article as a large card; the rest are hairline rows whose title link covers the row, with no repeated button. Every article has its own 24 x 24 drawing (`src/features/blog/data/post-scenes.ts`, one accent each), shown in the index and in "Sigue leyendo", where it helps to choose. The article itself opens with its text, or with its own cover if it has one. Tags sit at the end of the article.
- Cards and containers own their single `border border-rule`; lists inside containers (FAQ, Related Posts, metrics bands) use `divide-y` / `divide-x` without stacked outer rules.

## Typography Scale

Three typefaces of one family, loaded on `<html>` through `fontVariables` (`src/shared/lib/fonts.ts`). Do not add another one. The rule: **Pixel to look at, Sans to read, Mono for what gets typed or copied.**
- **`--font-pixel`** (Geist Pixel): titles and standout figures, always through `u-wide` or a prose `h2`, and only from 24px up. It ships one weight and blurs when small.
- **`--font-sans`** (Geist): everything else, inherited from `<body>`: copy, `h3` titles, buttons, forms, metadata. Weights 400, 500 and 600.
- **`--font-mono`** (Geist Mono): commands, code and keys. `<pre>`, `<code>`, and `<kbd>` take it on their own; use `font-mono` elsewhere.
- Color still carries hierarchy: `text` for titles and emphasis, `text-secondary` for copy, `text-dim` for metadata. Keep copy at `body` size or larger and never go below `micro`.
- Share images follow the same rule with the static `.ttf` files in `assets/`, loaded through `loadOgFonts()`, because Satori reads neither woff2 nor variable fonts. Emails keep a system font: mail clients do not load web fonts.
- PDF resources follow the same rule, with Geist Pixel from 12pt.

| Token | Fluid CSS size | Role |
| --- | --- | --- |
| `display` | `clamp(2.5rem, 6vw, 5.5rem)` | Closing Contact headline |
| `h1` | `clamp(2rem, 1.5rem + 3vw, 4.5rem)` | Section headings (`SectionHeader`) & internal page `<h1>` (`PageHeader`) |
| `group` | `clamp(1.75rem, 1.35rem + 1.6vw, 3rem)` | Company names and the standout figure in Experience, article titles |
| `h2` | `clamp(1.5rem, 2.2vw, 2rem)` | Card titles across Services, Experience, Projects & Process, prose and cheatsheet `<h2>` |
| `h3` | `clamp(1.125rem, 1.45vw, 1.375rem)` | Row titles, resource and article titles in lists, tabs, FAQ questions, metric figures |
| `lead` | `clamp(1.0625rem, 1.5vw, 1.4375rem)` | Section leads & taglines |
| `body` | `clamp(1rem, 1.1vw, 1.0625rem)` | Standard paragraphs & inputs |
| `meta` | `0.9375rem` (15px) | Buttons, dates, metadata |
| `micro` | `0.875rem` (14px) | Labels, chips |

- **Sentence case everywhere**, with no wide tracking.
- **No section or card numbers.** The four Process steps keep theirs because they are a real sequence.

## Buttons

Every button and button-like link takes its style from `buttonClasses` in `src/shared/components/ui/button.tsx`, through `Button`, `ArrowLink`, or directly. Pick a tone and a size; never write a button by hand or restyle one from `className`.

| Tone | Use |
| --- | --- |
| `action` (ochre) | Contact, send, subscribe and the main action of a page, or the selected option of a filter |
| `strong` (text color fill) | The main action of a card or content block (details, open guide, download CV) |
| `soft` (neutral fill) | Secondary actions, and any action that stands alone |
| `ghost` | Icon controls inside a bar or a field (search, theme, clear). Never a text action |

Two buttons side by side always have different tones, except filters, share and other sets of equal options. There are no outlined buttons and no text-only buttons.

| Size | Use |
| --- | --- |
| `md` (44px) | Page actions |
| `sm` (36px) | Toolbars, filters, dialog close, copy, share |
| `icon` (36px square) | A lone icon with an `aria-label` |

Icons follow the label (16px in `md`, 14px in `sm`). Only the previous chevron, network logos, and reactions go before it.

## Icons & Motion

- **Icons:** Lucide React with rounded default strokes (`strokeWidth={1.75}`), harmonized with the rounded surfaces. The Eskala brand files remain separate.
- **Logo:** the Peldaños steps are the E of "Eskala". It is a drawn file (`public/brand/eskala-logo-{dark,light}.svg`), never live text or shapes written in a component, and it renders at whole multiples of its 82×19 grid. The hero and the home share image show it large, in place of the typed name: never set the symbol next to "Eskala" in text, because it reads as two Es. Small square spots (favicon, app icon, avatar) use the symbol alone: 8×2 steps, each 1 right and 4 up (the same slope as the E), on a tile with stepped pixel corners. Product names are always written in full ("Eskala Cash").
- **Motion:** Framer Motion (`LazyMotion` + `domAnimation` + `MotionConfig reducedMotion="user"`), native scrolling, `cubic-bezier(0.22, 1, 0.36, 1)` curve, non-overlapping `<Reveal>` and `<MediaReveal>` entrances, and `useModalDialog` scroll locking. The steps rising in the hero and in Process are the only authored entrances; everything else uses the quiet reveals. No looping motion, pointer spotlights, or cards that grow on hover.
