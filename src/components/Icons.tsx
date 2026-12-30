type IconProps = { size?: number };

export function ArrowRight({ size = 14 }: IconProps) {
	return (
		<svg
			width={size}
			height={size}
			viewBox="0 0 16 16"
			fill="none"
			stroke="currentColor"
			stroke-width="1.6"
			stroke-linecap="round"
			stroke-linejoin="round"
			aria-hidden="true"
		>
			<path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
		</svg>
	);
}

export function ArrowUpRight({ size = 14 }: IconProps) {
	return (
		<svg
			width={size}
			height={size}
			viewBox="0 0 16 16"
			fill="none"
			stroke="currentColor"
			stroke-width="1.6"
			stroke-linecap="round"
			stroke-linejoin="round"
			aria-hidden="true"
		>
			<path d="M4 12 12 4M5.5 4H12v6.5" />
		</svg>
	);
}
