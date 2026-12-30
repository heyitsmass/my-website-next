type IconProps = { size?: number };

const base = {
	viewBox: '0 0 24 24',
	fill: 'none',
	stroke: 'currentColor',
	'stroke-width': 1.6,
	'stroke-linecap': 'round' as const,
	'stroke-linejoin': 'round' as const,
	'aria-hidden': true,
};

export function BrandMark({ size = 20 }: IconProps) {
	return (
		<svg class="brand-mark" width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
			<path
				d="M12 2.5v19M4.2 7.2l15.6 9.6M19.8 7.2 4.2 16.8"
				stroke="currentColor"
				stroke-width="1.5"
				stroke-linecap="round"
			/>
			<circle class="brand-dot" cx="12" cy="12" r="2.4" />
		</svg>
	);
}

export function WaveIcon({ size = 20 }: IconProps) {
	return (
		<svg width={size} height={size} {...base}>
			<path d="M2.5 12h2.3l2.4-7 4 14 3-10 2 3h5.3" />
		</svg>
	);
}

export function StemsIcon({ size = 20 }: IconProps) {
	return (
		<svg width={size} height={size} {...base}>
			<path d="M4 6.5h16M4 12h16M4 17.5h16" />
			<circle cx="8.5" cy="6.5" r="2" fill="currentColor" stroke="none" />
			<circle cx="15" cy="12" r="2" fill="currentColor" stroke="none" />
			<circle cx="10.5" cy="17.5" r="2" fill="currentColor" stroke="none" />
		</svg>
	);
}

export function AutomixIcon({ size = 20 }: IconProps) {
	return (
		<svg width={size} height={size} {...base}>
			<circle cx="5" cy="17" r="2.3" />
			<circle cx="19" cy="7" r="2.3" />
			<path d="M7.2 16.2c3.3-3.8 4.3-1 7.1-4.1 1.4-1.5 2.2-3 2.7-3.9" />
			<path d="m14.5 14.5 2.5-1.2-.9-2.6" />
		</svg>
	);
}

export function DecksIcon({ size = 20 }: IconProps) {
	return (
		<svg width={size} height={size} {...base}>
			<rect x="3" y="4" width="18" height="16" rx="2.5" />
			<path d="M8 8v8M12 8v8M16 8v8" />
			<circle cx="8" cy="10.5" r="1.5" fill="currentColor" stroke="none" />
			<circle cx="12" cy="14.5" r="1.5" fill="currentColor" stroke="none" />
			<circle cx="16" cy="9" r="1.5" fill="currentColor" stroke="none" />
		</svg>
	);
}

export function GuardsIcon({ size = 20 }: IconProps) {
	return (
		<svg width={size} height={size} {...base}>
			<path d="M12 3 4.5 6v5.8c0 4.5 3.1 7.6 7.5 9.2 4.4-1.6 7.5-4.7 7.5-9.2V6L12 3Z" />
			<path d="m8.8 12 2.2 2.2 4.3-4.4" />
		</svg>
	);
}

export function ScannerIcon({ size = 20 }: IconProps) {
	return (
		<svg width={size} height={size} {...base}>
			<circle cx="10.5" cy="10.5" r="5.8" />
			<path d="m15 15 5.2 5.2M7.8 10.5h5.4M10.5 7.8v5.4" />
		</svg>
	);
}

export function LedgerIcon({ size = 20 }: IconProps) {
	return (
		<svg width={size} height={size} {...base}>
			<path d="M6 3.5h8.7L19 7.8v12.7H6z" />
			<path d="M14.5 3.5v4.5H19M9 12h7M9 15.5h7M9 8.5h2.5" />
		</svg>
	);
}

export function StopIcon({ size = 20 }: IconProps) {
	return (
		<svg width={size} height={size} {...base}>
			<path d="M8.2 3.5h7.6l4.7 4.7v7.6l-4.7 4.7H8.2l-4.7-4.7V8.2z" />
			<path d="M9 12h6" />
		</svg>
	);
}

export function ArrowUpRight({ size = 14 }: IconProps) {
	return (
		<svg width={size} height={size} {...base} stroke-width={1.8}>
			<path d="M5 19 19 5M8 5h11v11" />
		</svg>
	);
}
