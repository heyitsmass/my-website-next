export const EMAIL = 'contact@heyitsmass.dev';

export const sections = [
	{ id: 'openmixer', label: 'OpenMixer', short: 'Mixer' },
	{ id: 'keystone', label: 'Keystone', short: 'Keys' },
	{ id: 'range', label: 'Range', short: 'Range' },
	{ id: 'process', label: 'Process', short: 'Proc' },
	{ id: 'contact', label: 'Contact', short: 'Contact' },
];

export const socials = [
	{ label: 'GitHub', href: 'https://github.com/heyitsmass' },
	{ label: 'LinkedIn', href: 'https://linkedin.com/in/heyitsmass' },
	{ label: 'Upwork', href: 'https://www.upwork.com/freelancers/~015c4bb9f994ab8cfb' },
];

export const callouts = [
	{
		id: '01',
		title: 'Audio engine',
		detail: 'Real-time Rust workspace, built so the audio thread never allocates or locks; engine, DSP, stems, analysis, automix and controller crates.',
	},
	{
		id: '02',
		title: 'Stem separation',
		detail: 'htdemucs splits a track into four stems for mute, solo, level and filter control; precomputed or live via ONNX Runtime on CPU with optional CUDA.',
	},
	{
		id: '03',
		title: 'Automix',
		detail: 'Plans the next track and transition from structure, phrase and vocal analysis, with transition recipes and mixer-state snapshots for restore.',
	},
	{
		id: '04',
		title: 'Decks & controllers',
		detail: 'Four decks with EQ, filter, gain, pads, loops and cue; MIDI learn, USB HID input and user-written controller maps.',
	},
];

export const keystoneFeatures = [
	{
		name: 'Session guards',
		text: 'reminders after compaction, a context warning at 70%, and a loop guard.',
	},
	{
		name: 'Slop scanner',
		text: 'flags missing timeouts, swallowed errors, hard-coded secrets and unbounded caches after edits.',
	},
	{
		name: 'Ledger file',
		text: 'tracks open rows in .keystone/ledger.md; done needs evidence, blocked names what only the user can supply.',
	},
	{
		name: 'Stop hook',
		text: 'blocks the end of a turn while ledger rows are open, and gives up after three blocked stops.',
	},
];

export const ledgerRows = [
	{ row: 'ROW 01', task: 'parser written', state: 'DONE', note: 'evidence: tests pass' },
	{ row: 'ROW 02', task: 'storage migration', state: 'OPEN', note: 'blocked: user decision' },
	{ row: 'ROW 03', task: 'docs updated', state: 'OPEN', note: 'evidence required' },
];

export interface Build {
	title: string;
	type: string;
	description: string;
	status?: string;
	href?: string;
}

export const builds: Build[] = [
	{
		title: 'Syntaxle',
		type: 'Word game',
		description: 'Wordle-style game for programmers, guessing syntax instead of five-letter words.',
		status: 'Alpha',
		href: 'https://syntaxle.dev',
	},
	{
		title: 'OpenSCAD Viewer',
		type: '3D design tool',
		description: 'Browser OpenSCAD editor with live 3D preview, compiles to WebAssembly.',
	},
	{
		title: 'Compress v2',
		type: 'Systems research',
		description: 'Rust compression engine with entropy dashboard comparing algorithms.',
	},
	{
		title: 'File Census',
		type: 'Developer tool',
		description: 'Cross-platform filesystem scanner building searchable categorized view of a drive.',
	},
	{
		title: 'Curator',
		type: 'Knowledge tool',
		description: 'CLI curation pipeline for a personal knowledge corpus.',
	},
];

export const work = [
	{
		title: 'Product Mapping Service',
		via: 'XGen AI',
		description: 'Redesigned the backend to cut system resources 40% and shorten sync times, opening the platform to new features and customers.',
	},
	{
		title: 'Interface Redesign',
		via: 'XGen AI',
		description: 'Overhauled the React frontend against Core Web Vitals targets through code-splitting and lighter payloads.',
	},
	{
		title: 'Systems Design',
		via: 'XGen AI',
		description: 'Redesigned a Shopify app end to end across frontend, database writes, and migrations, cutting maintenance downtime by 40%.',
	},
	{
		title: 'SaaS Training Platform',
		via: 'VirtualGuard',
		description: 'Built an enterprise dashboard giving teams clear visibility into employee training, from individual progress to company-wide trends.',
	},
];

export const revisions = [
	{
		rev: 'R1',
		title: 'Frame the problem class',
		text: 'OpenMixer’s audio thread never allocates or locks. One rule rules out a whole class of dropouts instead of chasing each glitch.',
	},
	{
		rev: 'R2',
		title: 'Choose the canonical primitive',
		text: 'Keystone wraps proven checks in hooks — slop scanner, ledger gate, session guards — instead of trusting prompt rules.',
	},
	{
		rev: 'R3',
		title: 'Hold the production bar',
		text: 'OpenMixer keeps the library local with no telemetry; Keystone flags missing timeouts, swallowed errors, secrets and unbounded caches.',
	},
	{
		rev: 'R4',
		title: 'Close with evidence',
		text: 'Keystone ledger rows close only with evidence or a named blocker; OpenMixer ships alpha with unverified hardware called out.',
	},
];

export const openSource = [
	{
		name: 'OpenChamber',
		type: 'Open source contribution',
		href: 'https://github.com/openchamber/openchamber',
		description:
			'Merged a fix clearing open push tags for deleted sessions in the open-source workspace for coding agents.',
		links: [
			{ label: 'PR #9443', href: 'https://github.com/openchamber/openchamber/pull/9443' },
			{
				label: 'issue #9442',
				href: 'https://github.com/openchamber/openchamber/issues/9442',
			},
		],
	},
];
