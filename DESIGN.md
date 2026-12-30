# Design System: Brandon Cannon Portfolio

## Overview
North Star: **"Quiet Product Launch"**
The portfolio reads like a modern design-tool or consumer-tech product launch: a deep near-black studio canvas, large crisp geometric sans typography, generous whitespace, and two luminous 3D concept renders that carry the page. The interface recedes so OpenMixer and Keystone feel like premium products rather than technical drawings. No drafting grids, registration marks, numbered tags, mono labels, or blueprint linework.

## Color
- **Canvas** (`bg`): `#090c0b` — page ground and sticky header.
- **Surface** (`surface`, `surface-2`): `#101514`, `#151d1b` — install panel, ledger panel, hover fills, media backing.
- **Ink** (`ink`, `ink-soft`, `ink-muted`): `#f2efe8`, `#b7c0b9`, `#8c9890` — headings, body copy, captions and metadata.
- **Hairline** (`line`, `line-strong`): `rgb(242 239 232 / 0.1)` and `0.2` — borders, dividers, pill outlines.
- **Accent** (`accent`): `#ff5a1f` — solid fill reserved for the single Contact action; outline/text accent for open ledger states and the stop-hook notice.

Contrast ratios: body soft ink on canvas 10.5:1; muted meta on canvas 6.6:1; dark text on orange 6.3:1; accent text on surface 5.9:1.

## Typography
- **Display, headings, body, controls:** Manrope variable (400–800, self-hosted at `/fonts/manrope-*.woff2`). Headings 700, tracking -0.03 to -0.038em; hero `clamp(3.1rem, 9.5vw, 5.75rem)`; body 17–20px with 1.6–1.68 line-height and ~48–52ch measure.
- **Code and data only:** Azeret Mono 400–500 for the install command, `/keystone` command list, and `.keystone/ledger.md` filename. Never used for labels, navigation, or headings.

## Spacing & Layout
- Container max-width 1120px; 20px gutters on mobile, 40px from 768px up.
- Sticky 72px header; hero padding `clamp(64px, 9vw, 116px)` top and `clamp(44px, 5vw, 64px)` bottom; project vertical rhythm `clamp(88px, 11vw, 144px)`.
- Project body: two columns above 760px — copy `0.95fr`, detail `1.25fr`, gap `clamp(32px, 6vw, 72px)`; single column on mobile.
- Media frames: 16px radius desktop, 14px mobile, one 1px hairline border, no shadow. Buttons and pills: 999px radius, 40px min-height. Panels: 12–16px radius.
- Elevation is declared once as a hairline border; no shadows, glass, or glow decoration.

## Components
- **Header:** sticky canvas bar with wordmark "Brandon Cannon", anchor nav (OpenMixer, Keystone), and the single solid orange Contact pill (`mailto:contact@heyitsmass.dev`). Nav hidden below 760px; wordmark and Contact remain.
- **Hero:** left-aligned identity block — "Brandon Cannon" h1, concise product-engineer lead, and two outlined pill links (OpenMixer, Keystone) with drawn arrow icons.
- **Project section:** heading row with a ghost pill link (plus text link for OpenMixer source), full-width rounded 3:2 3D concept render, visible concept-render caption, then editorial two-column body. Features are 4 hairline-divided rows: title left, detail right; no cards or icons.
- **Keystone install panel:** rounded surface containing the monospace command and a copy pill with Copied/failed live status. Command list below in small mono muted text.
- **Ledger panel:** rounded surface with `.keystone/ledger.md` filename, "Illustrative detail" label, three rows with task/note and DONE/OPEN pills, and a small orange stop-hook line. Illustrative data stays labeled.
- **Footer:** hairline top border, copyright, and social links with external arrow icons.

## 3D Media
- `public/images/plates/openmixer.png` — Seedream V5.5 sleek 3D four-deck controller render; prompt embedded in PNG metadata.
- `public/images/plates/keystone.png` — Nano Banana 3 four-module smoked-glass loop render with orange filament and gate prism; prompt embedded.
- Both are shown as concept renders with visible captions and descriptive alt text; neither is presented as a product screenshot or real session.

## Motion
- One authored moment: media frame images scale to 1.015 on hover over 0.65s cubic-bezier(0.16, 1, 0.3, 1); pill arrows nudge 2px on hover; color/border transitions are 0.2s.
- `prefers-reduced-motion: reduce` disables smooth scrolling, transitions, animations, and media hover scaling.

## Named Rules
- **The One Solid Orange Rule.** Solid `#ff5a1f` fill is reserved for the Contact action and skip link; everything else uses ink, hairlines, or orange outline/text.
- **The Quiet Frame Rule.** 3D renders lead inside one rounded hairline frame; captions label them as concept renders; no technical overlays sit on the artwork.
- **The One Voice Rule.** Manrope carries all UI voice; monospace appears only on actual commands and ledger data.
- **The Sourced Copy Rule.** State only sourced facts: OpenMixer is pre-release alpha, AGPLv3, Linux primary, Windows/macOS packages not hand-verified; Keystone is MIT with 31 skills, 16 commands, three hooks; ledger/session data is labeled illustrative.

## Do / Don't
- Do keep large whitespace, one crisp sans, rounded 3D media frames, and a single unmistakable Contact action.
- Do verify contrast, focus rings, selection, copy feedback, and mobile overflow.
- Don't reintroduce drafting grids, registration marks, blueprint lines, numbered callouts, uppercase mono labels, stencil badges, or section numbering.
- Don't use kickers/eyebrows above headings, gradient text, decorative glass/blur, icon-card grids, invented metrics, or unlabelled mock data.
