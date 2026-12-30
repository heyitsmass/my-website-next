# Design System: Brandon Cannon Portfolio

## Overview
North Star: **"Dark Editorial Workbench"**
A restrained, content-first portfolio on plum-charcoal: warm off-white text, an expressive **Fraunces** serif for display headings, Instrument Sans for body/UI, and a 12-column asymmetric editorial grid. Real product artifacts lead, an actual OpenMixer interface screenshot from the repository and the real Keystone ledger gate output on a sample ledger. Matte purple, lilac and blush accents add warmth through hand-drawn line icons, feature icon chips, a short heading rule, links and hovers, toned down so the page stays quiet. No AI concept renders, pill clusters, glow, oversized hero, or drafting-sheet technical chrome.

## Color
Color tokens live in `:root` in `src/styles.css` using the UI Colors scheme: semantic names, an **hsl() fallback** first, then **oklch() overrides** inside `@supports (color: oklch(0% 0 0))`. Site aliases (`--color-bg`, `--color-ink`, `--color-lilac` and so on) map to the semantic tokens so components never hard-code color literals.

- **Backgrounds:** `--bg-dark` `hsl(270 12% 3%)` / `oklch(0.13 0.008 315)`, `--bg` `hsl(280 8% 7%)` / `oklch(0.181 0.007 315)` (canvas, `#131114`), `--bg-light` `hsl(270 12% 10%)` / `oklch(0.211 0.012 308)` (surface, `#1a171d`), `--bg-lighter` `hsl(267 15% 14%)` / `oklch(0.246 0.022 305)` (surface-2, `#231e29`).
- **Text:** `--text` `hsl(22 21% 93%)` / `oklch(0.943 0.007 53)`, `--text-soft` `hsl(318 6% 69%)` / `oklch(0.755 0.015 336)`, `--text-muted` `hsl(316 5% 55%)` / `oklch(0.639 0.018 335)`.
- **Borders and highlight:** `--border-muted` `hsl(262 8% 19%)` / `oklch(0.3 0.015 305)` for decorative dividers, `--highlight` `hsl(264 8% 42%)` / `oklch(0.51 0.025 305)` for lifted edges, and `--border` `hsl(278 5% 42%)` / `oklch(0.52 0.02 315)` for functional boundaries (toggle track, Copy button, link underline). `--border` clears 3.2:1 against the surface and 3.4:1 against the canvas.
- **Matte accent trio:** `--primary` lilac `hsl(268 29% 75%)` / `oklch(0.777 0.054 307)`, `--secondary` blush `hsl(346 35% 76%)` / `oklch(0.784 0.053 3)`, `--tertiary` purple `hsl(267 23% 61%)` / `oklch(0.654 0.069 305)`, with matching `-soft` and `-edge` alpha tokens for icon chips. Quiet accents only: Contact link (blush), heading accent rule (purple to lilac to blush), feature icon chips (rotating trio), text-link and footer icons (lilac/blush hover), open ledger status (lilac), selection and focus outline (lilac), brand mark (lilac with blush dot).
- **Status roles:** `--danger`, `--warning`, `--success`, `--info` use muted hsl fallbacks and oklch overrides for future state messaging.

Contrast: ink on canvas 15.9:1; soft ink 8.5:1; muted ink 5.5:1; blush 9.3:1; lilac 9.1:1; matte purple 5.8:1; muted on surface 5.2:1.

## Typography
- **Display / headings:** **Fraunces** variable (400 to 600, self-hosted `/fonts/fraunces-*.woff2`) at weight 500 for h1/h2, tracking -0.022em, line-height 1 with 32px bottom margin; brand wordmark Fraunces 600. Feature h3 is 16px minimum; semantic ASCII h1/h2 in DOM.
- **Body / controls / feature titles:** **Instrument Sans** variable (400 to 700, self-hosted `/fonts/instrument-sans-*.woff2`). Type floors: primary copy and button labels 16px minimum; support text, captions, metadata, nav and footer links 14px minimum. Intro statement `clamp(1.16rem, 1.7vw, 1.4rem)`; feature titles 16px/600; feature descriptions 14px.
- **CTA and code/data:** **Azeret Mono** 400 to 500 for calls to action (Contact link, project text links, Copy button, footer links) and for code/data (install command, `/keystone` command list, ledger gate artifact). Calls to action use 16px at 500 weight with slight tracking in content; header controls (toggle and Contact) match the nav scale at 14px while keeping 44px hit areas; support and artifact data use 14px minimum.

## Spacing & Layout

- 4-point scale defined in `@theme` as `--space-1` (4px) through `--space-11` (96px), using rem so spacing follows user text size. Layout gaps, paddings and margins use these tokens; no ad hoc px values remain in spacing declarations.
- Container max-width 1280px; 20px gutters mobile, 40px from 768px.
- Sticky 68px header (69px painted). Header measures itself with ResizeObserver into `--header-height`; intro padding-top is `var(--header-height) + 96px`; `html` scroll-padding-top is `var(--header-height) + 16px`.
- 12-column grid with 32px column gaps. Intro: title columns 1–4, statement columns 6–12. Case: aside columns 1–3, main columns 5–12. At ≤900px both collapse to one column with 24px row gap and zero column gap on mobile.
- Display headings (`h1`, `h2`) use line-height 1 and 32px bottom margin. All interactive targets are at least 44px high; spacing between adjacent targets is at least 8px. Reflow verified at 320–1440px at 100% and 200% text size with no horizontal overflow.
- Media frame and artifact panel: 12px radius, one 1px hairline border, no shadow. Install row: 10px radius. Copy button: 7px radius. Feature icon chips: 32px squares at 8px radius. No pills.
- Elevation is a single hairline border; no shadows, glows, or blur.

## Artifacts (Real Evidence Only)
- **OpenMixer screenshot:** `public/images/work/openmixer.png`, real interface capture from the OpenMixer repository (`openmixer-web/src/assets/main-view.png`, 1600×960), 5:3 frame with descriptive alt and source caption.
- **Keystone ledger artifact:** HTML/monospace panel showing the real `ledger_gate.py --check` reason string on a sample three-row ledger with `.keystone/ledger.md`, sample rows, command, and source caption.
- No generated imagery ships on the page.

## Icons
Hand-drawn 24px viewBox stroke icons at 1.6 weight in `src/components/Icons.tsx`, consistent round caps/joins:
- Brand mark: official gradient ribbon-M logo from `/home/brandon/branding/SVG/Color/48.svg`, served as `public/images/brand-mark.svg` at 18×22px beside the Fraunces wordmark.
- OpenMixer features: waveform (Audio engine), layered stems (Stem separation), routed path (Automix), sliders (Decks & controllers).
- Keystone features: shield-check (Session guards), magnifier-scan (Slop scanner), document rows (Ledger file), octagon gate (Stop hook).
- External-link diagonal arrow (12–14px) on project links and footer socials; small document icon in the ledger artifact bar.
Icons are decorative (`aria-hidden`) beside text labels and never replace labels.

## Components
- **Header:** Fraunces wordmark with lilac/blush mark; OpenMixer and Keystone nav links hover lilac; Contact is the blush accent link (`mailto:contact@heyitsmass.dev`). Section links hide below 680px.
- **Intro:** asymmetry 4/7, Fraunces h1, role line with lilac dot, Instrument Sans statement.
- **Case section:** hairline top rule; left aside with Fraunces h2 + short purple→lilac→blush rule, definition-list facts, underlined text links with lilac arrows; right main column with artifact plate, lead paragraph, 2-column hairline-topped feature list with 32px accent icon chips; feature headings sit 32px above their descriptions. Each aside carries an accessible name (`OpenMixer project details`, `Keystone project details`).
- **Install row:** hairline surface row with monospace command and modest Copy button (hover lilac border/text), live Copied/failed status.
- **Footer:** hairline top; copyright left; social links with lilac/blush arrow icons.

## Three-Font Roles
- **Headings:** Fraunces (brand wordmark, h1, h2).
- **Subheadings / paragraphs:** Instrument Sans (intro copy, case leads, feature titles and details, facts, captions, nav links).
- **CTA / code:** Azeret Mono (Contact link, project text links, Copy button, footer links, install command, command list, ledger artifact).

## Dyslexic Friendly Mode
- **Toggle:** header switch labelled "Dyslexic friendly" on desktop and "Aa" on small screens at every width, `role="switch"`, `aria-checked`, `aria-label="Dyslexic friendly fonts"` and a polite live status message. Preference is stored in `localStorage` under `font-preference` and applied before paint by a small inline head script to avoid a font flash.
- **Font swap:** activating sets `html[data-font='dyslexic']`, overriding the display, sans, CTA and mono font tokens to self-hosted **Lexend** variable from Google Fonts (`public/fonts/lexend-*.woff2`, weights 400 to 700). Headings become weight 700 with looser line-height, body copy gains slight letter/word spacing, and facts labels use max-content columns so nothing overlaps.
- **Layout:** checked at 320, 360, 390, 768, 1024 and 1440px in both modes with zero horizontal overflow.

## Motion
- Quiet 0.2s transitions: link/icon color and arrow nudge (1px diagonal), copy button border/color, brand opacity, skip link. No image zoom, glow animations, scroll effects, or entrance animations. `prefers-reduced-motion` disables smooth scroll and transitions.

## Named Rules
- **The Real Artifacts Rule.** Product evidence is real: repository screenshot for OpenMixer, actual ledger-gate output for Keystone. No AI concept renders or mock screenshots.
- **The Toned Matte Trio Rule.** Purple/lilac/blush are muted accent signals (icons, short rules, link hover, Contact, focus); never large fills, gradients on text, or neon glow.
- **The No Pill Rule.** Links are plain underlined text with small icons; controls are modest rounded rectangles; no pill clusters or oversized buttons.
- **The Sourced Copy Rule.** OpenMixer: pre-release alpha, AGPLv3, Linux primary, Windows/macOS not hand-verified. Keystone: MIT, 31 skills, 16 commands, three hooks, Claude Code and OpenCode. Sample ledger labeled.

## Do / Don't
- Do keep Fraunces display + Instrument Sans body, the 3/8 editorial grid, hairline rules, real artifacts, and the rotating matte accent icon chips.
- Do verify contrast, responsive overflow 360–1440px, copy feedback, and reduced motion.
- Don't reintroduce AI concept renders, dark glow, oversized centered hero, pill button clusters, drafting grids, orange accents, or mono labels outside code/data.
