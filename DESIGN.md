---
name: Brandon Cannon Portfolio
description: A product engineer portfolio drawn as a working cutaway sheet on deep drafting film.
colors:
  film: "#0d1a17"
  film-deep: "#09110f"
  film-lift: "#13231f"
  ivory: "#ece8dd"
  ivory-soft: "#b6c2b6"
  revision-orange: "#ff5a1f"
  grid: "#1c342d"
  grid-major: "#28453d"
  line: "rgba(236, 232, 221, 0.22)"
  rule: "rgba(236, 232, 221, 0.36)"
  line-ink: "rgba(13, 26, 23, 0.3)"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(4.2rem, 10vw, 9rem)"
    fontWeight: 600
    lineHeight: 0.82
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(3.4rem, 9vw, 6.5rem)"
    fontWeight: 600
    lineHeight: 0.86
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.1
  body:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Azeret Mono, ui-monospace, monospace"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.6
    letterSpacing: "0.04em"
rounded:
  sm: "2px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  3xl: "96px"
components:
  contact-cta:
    backgroundColor: "{colors.revision-orange}"
    textColor: "{colors.film}"
    typography: "{typography.display}"
    rounded: "{rounded.sm}"
    padding: "6px 16px"
    height: "44px"
  outline-button:
    backgroundColor: "transparent"
    textColor: "{colors.ivory}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
    height: "44px"
  callout-active:
    backgroundColor: "{colors.film-lift}"
    textColor: "{colors.revision-orange}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
  nav-row-active:
    backgroundColor: "transparent"
    textColor: "{colors.revision-orange}"
    rounded: "{rounded.sm}"
    padding: "4px 8px"
  ledger-panel:
    backgroundColor: "{colors.film-deep}"
    textColor: "{colors.ivory}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "10px 14px"
---

# Design System: Brandon Cannon Portfolio

## Overview

**Creative North Star: "Drafting-Film Cutaway"**

The portfolio is one working engineering drawing on matte pine-black drafting film. Work is dissected in public: an exploded isometric OpenMixer assembly sits at poster scale beside a Keystone mechanism plate, both joined to labels by dashed leaders and numbered tags. The visual world is the engineer's drafting sheet, not a gallery of project cards. Every number, state, and title in the sheet is meant to trace to a real fact.

Depth comes from 1px linework, tonal steps in the film ground, title-block framing, registration marks, and dimension lines. There are no shadows, glows, gradients, or faked physical materials. Solid revision orange is reserved for the single Contact action; selected, active, and linked states use orange linework, outlines, or type instead.

**Key Characteristics:**
- Three-ink system: drafting film, ivory linework, revision orange; faint teal grid structure.
- Fixed ivory title block on the right on desktop; compact masthead on small screens.
- Drafting-film sheet with title-block metadata, sheet-index strip, exploded isometric cutaways.
- Condensed display grotesque for headings, technical mono for labels and data, clean sans for body.
- Flat 1px hairlines, square 2px corners, no shadows or glows.
- Motion limited to state color/opacity transitions; reduced-motion disables transitions and smooth scrolling.

## Colors

The palette is a strict three-ink system: cool pine-black film, warm ivory linework, and one high-visibility revision orange.

### Primary
- **Revision Orange** (`revision-orange`): The only saturated accent. Reserved for the Contact CTA fill, active outline/linework, dimension marks, links, active sheet-index rule, and Keystone's blocked-state warnings.

### Neutral
- **Drafting Film** (`film`): Page ground and text-mask background behind reading content.
- **Deep Film** (`film-deep`): Title-block rail alternate, fixed sheet-index strip, ledger and install panels.
- **Lifted Film** (`film-lift`): Selected callout background and hover state on sheet-index items.
- **Ivory** (`ivory`): Primary text, hairlines, drawing linework, and the title-block masthead ground on desktop.
- **Soft Ivory** (`ivory-soft`): Secondary labels, captions, status lines, and metadata.
- **Drafting Grid** (`grid`, `grid-major`): Faint two-axis drafting grid on the sheet and thin scrollbar.
- **Line** (`line`): Quiet dividers, borders, and guide/dim linework.
- **Rule** (`rule`): Stronger table and schedule rules separated from the faint grid.
- **Ink Line** (`line-ink`): Title-block borders and dividers on ivory surfaces.

### Named Rules
**The Single Solid Orange Rule.** Solid revision orange fill is reserved for the primary Contact action (and the mobile bottom-bar Contact cell). Selected modules, active navigation rows, tags, and site buttons use orange outlines, lines, or type instead.

**The Three-Ink Rule.** No fourth hue enters the page; hierarchy comes from ivory value, line weight, and orange position, not new colors.

## Typography

**Display Font:** Barlow Condensed (with Arial Narrow, sans-serif)
**Body Font:** Public Sans (with system-ui, sans-serif)
**Label/Mono Font:** Azeret Mono (with ui-monospace, monospace)

**Character:** Barlow Condensed is the drafted title-lettering voice — tall, narrow, and loud at poster scale. Azeret Mono handles callout numbers, metadata, commands, and table labels like instruments on a technical sheet. Public Sans carries the reading copy without competing with the drawing. All three are self-hosted in `public/fonts/` with `font-display: swap`.

### Hierarchy
- **Display** (600, `clamp(4.2rem, 10vw, 9rem)`, 0.82 line-height): `OPENMIXER` hero title; letter-spacing -0.02em.
- **Headline** (600, `clamp(3.4rem, 9vw, 6.5rem)`, 0.86): Section headings KEYSTONE, RANGE, PROCESS, LET'S TALK; uppercase.
- **Title** (600, 1.5–1.9rem, 1.1–1.2): Project names in schedules and revision rows; uppercase.
- **Body** (400, 1.0625rem, 1.6): Lead copy, max 56ch; schedule descriptions at 0.9375rem.
- **Label** (500, 0.6875rem, 1.6, 0.04em uppercase): Metadata tables, status lines, tags, nav numbers, captions, and commands. Never below 11px.

### Named Rules
**The Labeled Number Rule.** Numbers appear only when they carry drawing or sequence information (sheet index, callout IDs, revision marks); decorative numbering is removed.

## Layout

A single drawing sheet. On desktop (`min-width: 960px`) a fixed 300px ivory title block occupies the right edge; the sheet scrolls behind it with `margin-right: 300px`. Main content is centered to a 1028px max width with 52px inline padding and container-query-driven hero layouts (`sheet` container): single-column on phones, two-column at container ≥600px (equal columns), and a 4:8 text-to-drawing split at ≥800px. The sheet index is a fixed 46px bottom strip: full width on mobile, ending at the title block on desktop. Sections use a 96px top gap and 48px padding above a 1px rule. Tables switch to multi-column schedules at container ≥760px. The drafting grid is 80px square, repeating across the sheet, and text blocks use solid film masks so grid lines do not run through body copy.

## Motion

The drafting sheet wakes up rather than sitting still. The OpenMixer cutaway layers float in depth under the pointer, separate slightly on scroll, and lift with spring easing when a callout or tag is selected; the sheet grid drifts by a few pixels with the same pointer motion. Keystone stations pulse in sequence when the drawing enters view, a revision-orange loop trace runs along the plate, and the Stop gate arm releases in sequence. Callout detail changes fade in on a short ease-out. All motion is gated behind `prefers-reduced-motion: no-preference`; reduced-motion visitors get the static sheet with no transforms or animations.

### Named Rules
**The One Waking Sheet Rule.** Motion lives on the cutaway drawings and their state changes, never as ambient entrance animation on every section.

## Elevation & Depth

Flat by design. There are no `box-shadow` values, glows, blurs, or gradients. Hierarchy is carried by tonal film steps (`film`, `film-deep`, `film-lift`), 1px ivory hairlines, title-block contrast, and isometric drawing layers. Isometric plates are painted bottom-up and active callout layers move to revision orange linework while inactive layers drop to 52% opacity; tag labels stay full contrast.

### Named Rules
**The Lines Not Light Rule.** Depth is drawn with linework, tonal steps, and opacity — never shadow, glow, or blur.

## Shapes

Near-square corners: 2px radius on buttons, callout buttons, install boxes, and panels. Radii stay at 2px; pills and large rounded cards are absent. Borders are 1px solid lines. The signature geometry is the isometric plate: diamonds and parallelograms projected from a 2:1 plane, with 1px non-scaling strokes, circular knobs rendered as true ellipses, dashed leaders, and rectangular numbered tags (34×26 units in a 620-unit viewBox).

## Components

### Buttons
- **Shape:** 2px radius, 1px border, min-height 44px.
- **Contact CTA:** Solid revision-orange fill, film text, Barlow Condensed uppercase; 44px tall on mobile and 56px tall with 1.8rem type in the desktop title block. Includes a drawn inline SVG arrow.
- **Outline Button:** Transparent ground, ivory border/text (e.g., Source on GitHub), or revision-orange border/text for the primary site link; hover fills ivory (neutral) or lifts to film-lift (orange outline).
- **Hover / Focus:** 0.15s color/background transitions; global 2px revision-orange focus-visible outline with 3px offset (film outline on ivory surfaces).

### Callout Selectors (Signature Component)
- **Shape:** Two-column grid of full-border buttons, 2px radius, min-height 52px (46px in narrow two-column layouts).
- **State:** Inactive is film ground with `line` border; selected (`aria-pressed="true"`) is film-lift ground with revision-orange border and text, never a solid orange fill.
- **Behavior:** Click or keyboard focus updates the active cutaway layer and swaps the detail panel (`aria-live="polite"`). Numbered tags in the SVG cutaway are focusable `role="button"` controls that select the same layer.

### Cutaway Material Plates
- **OpenMixer plate:** Generated sleek 3D product render of a modern dark glass/metal four-deck controller with warm orange ring accents (`public/images/plates/openmixer.png`, Seedream V5.5, 1248×832, prompt embedded in PNG metadata). Sits behind the SVG cutaway at 48% opacity with `mix-blend-mode: screen`, scaled slightly and feathered top/bottom by a linear mask.
- **Keystone plate:** Generated sleek 3D render of four translucent smoked-glass modules linked by a glowing orange filament loop, with a luminous orange gate prism at the fourth module (`public/images/plates/keystone.png`, Nano Banana 3, 1248×832, prompt embedded). Sits inside the cutaway's bordered stage at 40% opacity with screen blend and left/right edge feathering.
- **Behavior:** Decorative only (`alt=""`, `aria-hidden="true"`, pointer-events none); images drift slowly (`plate-drift`, 18–22s alternate) behind the drawings, never compete with linework, and freeze under reduced motion. Keystone plate is lazy-loaded. Art direction is sleek, tech-focused 3D minimalism — no brass, gears, machinery or workshop industrial cues.

### Cutaways (Signature Component)
- **OpenMixer:** Four exploded isometric plates — decks/controllers, automix planner, stems, engine — with six named engine-stage blocks, dashed leaders, and numbered tags 01–04. Inactive geometry dims; tags stay legible.
- **Keystone:** One isometric base plate with four linked stations — guards, scanner, ledger, stop hook — numbered 01–04 in the same leader and tag system, with the ledger rows retained as a labelled illustrative detail beneath.
- **Style:** 1px non-scaling strokes, film fills, revision-orange active layer, no textures or raster images.

### Title Block / Navigation
- **Desktop:** Fixed 300px ivory rail with registration mark, BC monogram, 3.6rem name, role/location, four-row metadata table (Open to, Work, Site, Sheet 0X/05), vertical section navigation, and bottom Contact block with social links.
- **Active nav row:** 1px revision-orange border and revision-orange text on transparent ground; hover uses film border.
- **Mobile:** Compact ivory masthead with name, role, location, and solid orange Contact button; navigation moves to the fixed bottom sheet-index strip. Below 960px the Contact cell of the strip is a solid orange block.
- **Sheet Index:** Three equal cells — OpenMixer, Keystone, and a Contact mailto cell — with uppercase 11px Azeret Mono labels; the active section cell uses revision-orange text and a 3px top rule.

### Ledger / Schedule Panels
- **Style:** Deep film ground, 1px line border, 2px radius, monospaced 12px content; rows separated by stronger `rule` lines; open rows and blocked banner use revision-orange text/border (outline only, no fill). Headers identify illustrative data.

## Do's and Don'ts

### Do:
- **Do** keep film, ivory, and revision orange as the only hue families.
- **Do** use 1px linework, isometric geometry, dashed leaders, numbered tags, and registration marks for visual structure.
- **Do** reserve solid revision orange for Contact and use orange outlines/lines for active and selected states.
- **Do** keep mono labels at 11px or larger and maintain 4.5:1 contrast for body text.
- **Do** state project facts honestly, label illustrative mock data, and qualify unverified platforms.
- **Do** preserve reduced-motion behavior and keyboard-operable callouts and navigation.

### Don't:
- **Don't** add shadows, glows, gradients, blur, glass effects, or rounded cards.
- **Don't** add kickers/eyebrows above headings, decorative section numbers, or fake performance metrics.
- **Don't** use Unicode arrows or emoji as icons; draw SVG icons in a consistent stroke.
- **Don't** fill selected modules, active nav rows, or site buttons with solid orange.
- **Don't** let the drafting grid compete with table rules or run through body text.
- **Don't** ship placeholder metrics such as `[X]%` or unsourced metadata.
