export const EMAIL = 'contact@heyitsmass.dev';

export const sections = [
	{ id: 'openmixer', label: 'OpenMixer' },
	{ id: 'keystone', label: 'Keystone' },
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
