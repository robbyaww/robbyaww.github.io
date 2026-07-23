# CLAUDE.md — Robby Awalul Portfolio

Personal portfolio site for Robby Awalul Meviansyah, Senior iOS Developer
(fintech/banking, Jakarta). Single-page, dark minimal, in the spirit of
Emil Kowalski / Vercel / Linear.

## Stack

- Plain HTML + CSS + vanilla JS. **No build step, no frameworks, no npm.**
- Three files: `index.html`, `styles.css`, `script.js`. Keep it that way
  unless explicitly asked to restructure.
- Run locally: open `index.html` directly, or `npx serve .` for a local server.
- Fonts via Google Fonts: Geist (sans), Geist Mono (mono), Instrument Serif
  (italic accent only).

## Design system

All tokens live in `:root` in `styles.css`. **Never hardcode colors, easing
curves, or fonts — always use the CSS variables.**

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#0a0a0b` | Page background |
| `--surface` | `#131316` | Cards, code block |
| `--border` | `rgba(255,255,255,0.08)` | All borders/dividers |
| `--text-1` | `#ededef` | Primary text |
| `--text-2` | `#8a8a93` | Secondary text |
| `--text-3` | `#56565e` | Labels, metadata |
| `--accent` | `#f2673f` | Swift orange — the ONLY accent color |

- Accent is used sparingly: code-snippet strings, focus rings, selection,
  project stack line. Do not spread it further.
- The signature element is the Swift code snippet in the hero. Don't add
  competing "signature" moments — one is enough.
- Layout: single centered column, `--col: 44rem`. Sections divided by
  1px `--border` top rules. Responsive breakpoint at 640px collapses
  two-column grids (timeline, skills) to one column.
- Copy voice: first person, concise, concrete numbers over adjectives.
  No em-dash walls, no buzzwords.

## Animation rules (from emilkowalski/skills — follow strictly)

1. **Easing**: enters/exits use `var(--ease-out)`
   (`cubic-bezier(0.23,1,0.32,1)`). On-screen movement uses
   `var(--ease-in-out)`. **Never `ease-in` on UI. Never built-in weak easings
   for enters.**
2. **Duration**: UI interactions ≤ 300ms (`--dur-fast: 150ms`,
   `--dur-base: 250ms`). Page-load/scroll reveals may go up to 600ms since
   they're seen rarely.
3. **Only animate `transform` and `opacity`** (GPU-friendly). Never animate
   `height`, `width`, `margin`, `padding`.
4. **Never animate from `scale(0)`** — start from `scale(0.95)`+`opacity: 0`.
5. **Press feedback**: pressable elements get `transform: scale(0.97)` on
   `:active` with 160ms `--ease-out`.
6. **Stagger**: 30–80ms between items (currently 60ms via `--i` custom
   property on `.stagger` elements). Decorative only — never block
   interaction while staggering.
7. **Hover states** must be gated:
   `@media (hover: hover) and (pointer: fine)`.
8. **`prefers-reduced-motion`**: keep opacity fades, remove all
   transform-based movement. The block at the bottom of `styles.css` must
   cover any new animation you add.
9. **CSS transitions over keyframes** for anything that can be triggered
   repeatedly/interrupted. Keyframes only for one-shot load animations.
10. **`transition: all` is banned** — always list explicit properties.

## Content rules

- Source of truth for facts: Robby's CV (experience, dates, metrics).
  Don't invent numbers or achievements.
- **Public contact = email + LinkedIn only. Never add the phone number to
  the site.**
- Experience is a timeline — order is newest first and carries meaning;
  keep the chronological structure.
- Bullets per role: max 3–4, condensed for web (the CV has the full detail).

## Accessibility / quality floor

- Visible `:focus-visible` outlines on all interactive elements.
- Semantic HTML: `<main>`, `<section>`, `<ol>` for the timeline, `<dl>` for
  skills. Decorative elements (code snippet) carry `aria-hidden="true"`.
- Responsive down to ~360px wide.
- Test any animation change with reduced motion enabled.

## When adding features

Likely future additions and how to slot them in:

- **New role / project**: copy an existing `.timeline__item` / `.card`
  block; keep bullet counts tight.
- **Blog / writing section**: new `.section.reveal` before Contact, same
  `section__title` pattern.
- **OG image + favicon**: add `<meta property="og:*">` tags in `<head>`;
  keep the dark palette.
- **Analytics**: only privacy-friendly (e.g. Plausible/umami script tag),
  no cookie banners needed.
