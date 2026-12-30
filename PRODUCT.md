# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Hiring managers, recruiters, and freelance or contract clients evaluating Brandon Cannon as a product engineer. Both audiences arrive cold, often on mobile between other tasks, and share one job: decide quickly whether Brandon is worth a conversation about a role or project.

## Product Purpose

A single-page personal site for Brandon Cannon (heyitsmass) that presents his product engineering range, flagship builds, open-source contributions, and work history. Success means the visitor understands what he builds, believes he can handle end-to-end product work, and contacts him through one clear path.

## Positioning

Product engineering shown through real products and the process behind them: commerce systems, full-stack web work, and open-source builds such as OpenMixer, Keystone, and contributions to OpenChamber. The site should read as evidence of how Brandon thinks and ships, not a generic list of technologies.

## Operating Context

Brandon is a product engineer based in Las Vegas, NV. The site is a static Vite + Preact + Tailwind v4 single page deployed on Cloudflare Pages (project `heyitsmass-dev`) at heyitsmass.dev. Pushing to `main` auto-deploys through GitHub Actions; `bun run build` produces a prerendered `dist/` with a generated `dist/index.md` for Agent-friendly markdown negotiation via Cloudflare Pages Functions. Contact channels in use: email contact@heyitsmass.dev, GitHub github.com/heyitsmass, LinkedIn linkedin.com/in/heyitsmass, Upwork profile.

## Capabilities and Constraints

- One page, contact as the single primary action.
- Content areas: flagship projects (OpenMixer, Keystone), open-source contributions (including OpenChamber), other personal projects, work history, and contact links.
- Real personal projects from prior work: Syntaxle (alpha, syntaxle.dev), OpenSCAD Viewer, Compress v2, File Census, Curator.
- Work history references XGen AI, Zoovu, and VirtualGuard; several prior descriptions contain unresolved placeholder metrics ([X]%, [X]ms) that must not ship as claims.
- OpenMixer: open-source (AGPLv3) cross-platform DJ application, pre-release alpha, Rust real-time audio engine, Tauri v2 + Svelte front end; site openmixer.dev. Its status and hardware verification limits must be stated honestly.
- Keystone: MIT-licensed engineering-judgment plugin for Claude Code and OpenCode; 31 skills, slop scanner, completion ledger gate, session guards; installed via `/plugin marketplace add heyitsmass/keystone`.
- No fabricated testimonials, customers, benchmarks, claims, or project outcomes.
- Visual world is undecided; the incumbent design is considered outdated and is anti-reference. Maintenance-mode page from commit `7f0cc9b` is the live default until the new site ships.

## Brand Commitments

Name: Brandon Cannon / heyitsmass. Voice: direct, technical, plainspoken. No unverified claims.

## Evidence on Hand

- Maintenance page (commit `7f0cc9b`): name, rebuild status, contact@heyitsmass.dev, GitHub, LinkedIn, Upwork, Las Vegas.
- Preserved project data in stash (`src/data/personal-projects.ts`) and published OpenMixer site at `/home/brandon/openmixer/openmixer-web`.
- Keystone repository at `/home/brandon/projects/keystone`.
- Open source contribution context: OpenChamber.

## Product Principles

1. Show real evidence over claims: live products, repositories, and honest status labels.
2. Lead with range and process, not a generic tech-stack list.
3. Make the single contact action obvious and easy on any device.
4. Keep the site fast, static, accessible, and deployable on Cloudflare Pages with the existing stack.

## Accessibility & Inclusion

No product-specific standard stated yet; web baseline accessibility applies (semantic HTML, keyboard access, sufficient contrast, reduced-motion support).
