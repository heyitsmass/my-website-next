# Design System: Brandon Cannon Portfolio

## Overview
North Star: **"Dark Editorial Workbench"**
A restrained, content-first portfolio on neutral charcoal: warm off-white Instrument Sans typography, a 12-column asymmetric editorial grid, and real product artifacts. OpenMixer is shown through an actual interface screenshot from the project repository; Keystone through the real output string of its ledger gate on a sample ledger. The interface carries no pill-button clusters, no glow, no oversized name hero, and no AI concept renders. Orange is a single quiet accent on the Contact link.

## Color
- **Canvas** (`bg`): `#121211` — page ground and sticky header.
- **Surface** (`surface`, `surface-2`): `#181817`, `#1f1e1c` — media frame backing, artifact panel, install row, hover fills.
- **Ink** (`ink`, `ink-soft`, `ink-muted`): `#ece9e1`, `#aaa69d`, `#8d8980` — headings/emphasis, body copy, captions and metadata.
- **Hairline** (`line`, `line-strong`): `rgb(236 233 225 / 0.1)` and `0.24` — borders, dividers, underlines.
- **Accent** (`accent`): `#ff5a1f` — quiet text accent reserved for the Contact link only.

Contrast ratios: ink on canvas 15.4:1; soft ink 7.7:1; muted ink 5.4:1; accent 6.0:1; muted on surface 5.1:1.

## Typography
- **Display, headings, body, controls:** Instrument Sans variable (400–700, self-hosted `/fonts/instrument-sans-*.woff2`). Headings 600 with tracking -0.025 to -0.032em; h1/h2 modest `clamp(2rem, 3.6vw, 2.9rem)`; intro statement `clamp(1.16rem, 1.7vw, 1.4rem)` at 1.52 line-height; body 16px/1.6–1.68.
- **Code and data only:** Azeret Mono 400–500 for install command, `/keystone` command list, and the ledger gate artifact. Never used for navigation or labels.

## Spacing & Layout
- Container max-width 1120px; 20px gutters mobile, 40px from 768px.
- Sticky 68px header; intro padding `clamp(64px, 8vw, 104px)` top and `clamp(48px, 6vw, 72px)` bottom.
- 12-column grid with 32px column gaps. Intro: title columns 1–4, statement columns 6–12. Case: aside columns 1–3, main columns 5–12. At ≤900px both collapse to one column with 24px row gap.
- Media frame and artifact panel: 12px radius, one 1px hairline border, no shadow. Install row: 10px radius. Copy button: 7px radius. No pills anywhere.
- Elevation is a single hairline border; no shadows, glows, or blur.

## Artifacts (Real Evidence Only)
- **OpenMixer screenshot:** `public/images/work/openmixer.png` — real interface capture from the OpenMixer repository (`openmixer-web/src/assets/main-view.png`, 1600×960). Shown in a 5:3 frame with alt text describing decks, waveforms, stems controls and library, and caption "OpenMixer interface — screenshot from the project repository."
- **Keystone ledger artifact:** HTML/monospace panel showing the real `ledger_gate.py --check` reason string from the Keystone repository run on a sample three-row ledger, with its sample ledger rows and command line; captioned "Real reason string from the ledger gate on a sample three-row ledger."
- No generated or illustrative hero imagery ships on the page.

## Components
- **Header:** wordmark "Brandon Cannon" left; OpenMixer and Keystone text links plus orange Contact link right (`mailto:contact@heyitsmass.dev`). Section nav hides below 680px; wordmark and Contact remain.
- **Intro:** compact editorial identity block — modest h1, role/location line, right-column statement paragraph. No pill actions or oversized hero.
- **Case section:** hairline top rule; left aside with h2, definition-list facts (State/License/Platforms or License/Runs in/Scope) and underlined text links; right main column with artifact plate, lead paragraph, and 2-column hairline-topped feature list.
- **Install row:** hairline surface row with monospace `/plugin marketplace add heyitsmass/keystone` and a quiet Copy button with live Copied/failed status; command list beneath in small mono.
- **Footer:** hairline top; copyright left, plain text social links right.

## Motion
- Minimal feedback only: 0.2s color/border/opacity transitions on links, copy button, and skip link. No image scaling, bounce arrows, scroll effects, or entrance animations. `prefers-reduced-motion` disables smooth scroll and transitions.

## Named Rules
- **The Real Artifacts Rule.** Product evidence is real: repository screenshot for OpenMixer, actual ledger-gate output for Keystone. No AI concept renders, fake logos, metrics, or mock screenshots.
- **The Quiet Contact Rule.** `#ff5a1f` appears only on the Contact link (and the focus outline may use ink). No orange fills, pills, status accents, or decorative orange.
- **The No Pill Rule.** Links are plain underlined text; controls are modest rounded rectangles; no arrow icons or pill clusters.
- **The Sourced Copy Rule.** OpenMixer is pre-release alpha, AGPLv3, Linux primary, Windows/macOS packages not hand-verified; Keystone is MIT with 31 skills, 16 commands, three hooks, Claude Code and OpenCode support. Sample ledger is labeled.

## Do / Don't
- Do keep the 12-column asymmetry, hairline rules, real artifacts, generous whitespace, and Instrument Sans voice.
- Do verify contrast, responsive overflow from 360–1440px, copy feedback, and focus states.
- Don't reintroduce dark glow, giant centered name hero, pill button clusters, arrow icons, 3D concept renders, drafting grids, or mono labels outside code/data.
