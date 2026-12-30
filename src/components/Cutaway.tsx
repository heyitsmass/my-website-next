/*
 * Exploded isometric drawing. Each layer is drawn flat in plane coordinates
 * (u along the long edge, v across) and projected by one isometric matrix, so
 * circles become true ellipses. non-scaling-stroke keeps the hairlines 1px.
 */

import { useEffect, useRef } from 'preact/hooks';

const PLANE_U = 340;
const PLANE_V = 88;
const ORIGIN_X = 100;
const ORIGIN_Y = 14;
const GAP = 94;
const COS = 0.866;
const SIN = 0.5;
const engineStages = ['ENGINE', 'DSP', 'STEMS', 'ANALYSIS', 'AUTOMIX', 'CONTROLLERS'];

/** Screen position of plane point (u, v) on the layer at stack position `level`. */
function project(u: number, v: number, level: number) {
	const x = ORIGIN_X + COS * (u - v);
	const y = ORIGIN_Y + level * GAP + SIN * (u + v);
	return [Math.round(x * 10) / 10, Math.round(y * 10) / 10] as const;
}

/** Deterministic waveform polyline around `mid`, so prerender and client agree. */
function wave(from: number, to: number, mid: number, amp: number, seed: number) {
	const points: string[] = [];
	for (let u = from, i = seed; u <= to; u += 4, i += 1) {
		const size = (((i * 37) % 11) / 10) * amp;
		points.push(`${u},${(mid + (i % 2 ? size : -size)).toFixed(1)}`);
	}
	return points.join(' ');
}

function DeckSurface() {
	return (
		<>
			{[0, 1, 2, 3].map((deck) => {
				const u = 6 + deck * 83;
				return (
					<g key={deck}>
						<rect class="plate" x={u} y="5" width="78" height="78" />
						<circle cx={u + 27} cy="34" r="22" />
						<circle cx={u + 27} cy="34" r="6" />
						<path d={`M${u + 27} 34L${u + 43} 19`} />
						<rect x={u + 55} y="12" width="4" height="50" />
						<rect x={u + 51} y={28 + ((deck * 13) % 22)} width="12" height="6" />
						{[18, 36, 54].map((v) => (
							<g key={v}>
								<circle cx={u + 70} cy={v} r="5" />
								<path d={`M${u + 70} ${v}v-5`} />
							</g>
						))}
						<polyline points={wave(u + 6, u + 70, 72, 7, deck * 3)} />
					</g>
				);
			})}
		</>
	);
}

function AutomixLayer() {
	return (
		<>
			{[16, 58, 100, 142, 184, 226, 268, 310].map((u) => (
				<path key={u} d={`M${u} 8v8`} />
			))}
			<rect x="16" y="24" width="196" height="22" />
			<rect x="142" y="56" width="180" height="22" />
			<polyline points={wave(22, 136, 35, 8, 2)} />
			<polyline points={wave(220, 316, 67, 8, 5)} />
			<path d="M142 24C176 24 178 46 212 46M142 78C176 78 178 56 212 56" />
			<path class="dashed" d="M142 6V82M212 6V82" />
		</>
	);
}

function StemsLayer() {
	return (
		<>
			{[14, 34, 54, 74].map((v, stem) => (
				<g key={v}>
					<rect x="12" y={v - 6} width="12" height="12" />
					<path d={`M32 ${v + 8}H328`} class="dashed" />
					<polyline points={wave(36, 324, v, 4 + stem * 1.5, stem * 4 + 1)} />
				</g>
			))}
		</>
	);
}

function EngineLayer() {
	return (
		<>
			{engineStages.map((stage, index) => {
				const u = 12 + index * 54;
				return (
					<g key={stage}>
						<rect x={u} y="22" width="46" height="44" />
						{index === 0 && (
							<>
								<circle cx={u + 23} cy="44" r="9" />
								<path d={`M${u + 23} 44h12`} />
							</>
						)}
						{index === 1 && (
							<polyline
								points={wave(u + 8, u + 38, 44, 8, 4)}
								strokeWidth="1"
							/>
						)}
						{index === 2 &&
							[34, 44, 54].map((v) => (
								<path key={v} d={`M${u + 9} ${v}h28`} />
							))}
						{index === 3 && (
							<>
								<path d={`M${u + 10} 58v-8M${u + 22} 58v-18M${u + 34} 58v-12`} />
								<path d={`M${u + 8} 58h30`} />
							</>
						)}
						{index === 4 && (
							<>
								<rect x={u + 7} y="34" width="13" height="18" />
								<rect x={u + 26} y="34" width="13" height="18" />
								<path d={`M${u + 20} 43h6M${u + 23} 40l3 3-3 3`} />
							</>
						)}
						{index === 5 && (
							<>
								{[29, 39, 49].map((x) => (
									<g key={x}>
										<circle cx={u + x} cy="44" r="5" />
										<path d={`M${u + x} 44v-5`} />
									</g>
								))}
							</>
						)}
					</g>
				);
			})}
			<path d="M40 72H330" class="dashed" />
		</>
	);
}

/* Listed top of the stack first. */
const layers = [
	{ id: '04', label: 'DECKS', Content: DeckSurface },
	{ id: '03', label: 'AUTOMIX', Content: AutomixLayer },
	{ id: '02', label: 'STEMS', Content: StemsLayer },
	{ id: '01', label: 'ENGINE', Content: EngineLayer },
];

export function Cutaway({
	active,
	onSelect,
}: {
	active: string;
	onSelect?: (id: string) => void;
}) {
	const [leftX, leftY] = project(0, PLANE_V, 0);
	const [rightX, rightY] = project(PLANE_U, 0, 0);
	const drop = (layers.length - 1) * GAP;
	const svgRef = useRef<SVGSVGElement>(null);
	const activeRef = useRef(active);
	const wakeRef = useRef<() => void>(() => {});
	activeRef.current = active;

	useEffect(() => {
		const svg = svgRef.current;
		if (!svg) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		const section = svg.closest('section') ?? svg;
		const sheet = svg.closest('.sheet') as HTMLElement | null;
		const layerEls = Array.from(svg.querySelectorAll<SVGGElement>('.layer'));
		const depth = [0.4, 0.65, 0.9, 1.15];
		const stack = [-1, -0.33, 0.33, 1];
		const motion = { px: 0, py: 0, tx: 0, ty: 0, scroll: 0, tscroll: 0 };
		const lifts = [0, 0, 0, 0];
		let raf = 0;
		let running = false;
		let visible = true;

		const tick = () => {
			running = false;
			motion.px += (motion.tx - motion.px) * 0.12;
			motion.py += (motion.ty - motion.py) * 0.12;
			motion.scroll += (motion.tscroll - motion.scroll) * 0.09;

			let moving =
				Math.abs(motion.tx - motion.px) > 0.002 ||
				Math.abs(motion.ty - motion.py) > 0.002 ||
				Math.abs(motion.tscroll - motion.scroll) > 0.002;

			layerEls.forEach((layer) => {
				const level = Number(layer.dataset.level);
				const targetLift = layer.dataset.layer === activeRef.current ? -8 : 0;
				lifts[level] += (targetLift - lifts[level]) * 0.16;
				if (Math.abs(targetLift - lifts[level]) > 0.05) moving = true;

				const dx = motion.px * 9 * depth[level];
				const dy =
					motion.py * 6 * depth[level] +
					motion.scroll * 18 * stack[level] +
					lifts[level];
				const scale = layer.dataset.layer === activeRef.current ? 1.012 : 1;
				layer.style.transform = `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px) scale(${scale})`;
			});

			sheet?.style.setProperty('--grid-x', `${(-motion.px * 4).toFixed(2)}px`);
			sheet?.style.setProperty('--grid-y', `${(-motion.py * 4).toFixed(2)}px`);

			if (moving && visible) start();
		};

		const start = () => {
			if (running || !visible) return;
			running = true;
			raf = requestAnimationFrame(tick);
		};

		const onScroll = () => {
			const rect = section.getBoundingClientRect();
			const vh = window.innerHeight;
			motion.tscroll = Math.max(
				0,
				Math.min(1, -rect.top / Math.max(rect.height, vh * 0.75)),
			);
			start();
		};

		const onPointer = (event: PointerEvent) => {
			if (event.pointerType === 'touch') return;
			const rect = svg.getBoundingClientRect();
			motion.tx = Math.max(
				-1,
				Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2),
			);
			motion.ty = Math.max(
				-1,
				Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2),
			);
			start();
		};

		const onLeave = () => {
			motion.tx = 0;
			motion.ty = 0;
			start();
		};

		const io = new IntersectionObserver(
			(entries) => {
				visible = Boolean(entries[0]?.isIntersecting);
				if (visible) {
					onScroll();
					start();
				}
			},
			{ threshold: 0.05 },
		);
		io.observe(svg);
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll);
		section.addEventListener('pointermove', onPointer);
		section.addEventListener('pointerleave', onLeave);
		onScroll();
		wakeRef.current = start;

		return () => {
			cancelAnimationFrame(raf);
			io.disconnect();
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
			section.removeEventListener('pointermove', onPointer);
			section.removeEventListener('pointerleave', onLeave);
			wakeRef.current = () => {};
			layerEls.forEach((layer) => {
				layer.style.transform = '';
			});
			sheet?.style.removeProperty('--grid-x');
			sheet?.style.removeProperty('--grid-y');
		};
	}, []);

	useEffect(() => {
		wakeRef.current();
	}, [active]);

	return (
		<svg
			ref={svgRef}
			class="cutaway"
			viewBox="-52 0 672 560"
			role="group"
			aria-label={`Exploded drawing of OpenMixer in four layers: decks and controllers on top, then the automix planner, stem separation and the audio engine. Layer ${active} is highlighted.`}
		>
			<path
				class="guide"
				d={`M${leftX} ${leftY}v${drop}M${rightX} ${rightY}v${drop}M560 40v32M544 56h32`}
			/>
			<circle class="guide" cx="560" cy="56" r="9" />

			{/* Painted bottom-up so upper plates sit in front. */}
			{layers
				.map(({ id, label, Content }, level) => {
					const [x, y] = project(0, 0, level);
					const [tipX, tipY] = project(PLANE_U, 0, level);
					const [aX, aY] = project(0, PLANE_V, level);
					const [bX, bY] = project(PLANE_U, PLANE_V, level);
					return (
						<g
							key={id}
							class="layer"
							data-active={id === active}
							data-layer={id}
							data-level={level}
						>
							<path
								d={`M${aX} ${aY}v6L${bX} ${bY + 6}L${tipX} ${tipY + 6}v-6M${bX} ${bY}v6`}
							/>
							<g transform={`matrix(${COS} ${SIN} ${-COS} ${SIN} ${x} ${y})`}>
								<rect class="plate" width={PLANE_U} height={PLANE_V} />
								<Content />
							</g>
							{id === '01' &&
								engineStages.map((stage, index) => {
									const centerU = 12 + index * 54 + 23;
									const [lx, by] = project(centerU, 66, level);
									const ly = 396.5 + index * 27;
									return (
										<g key={stage}>
											<path class="leader" d={`M${lx} ${by}V${ly}`} />
											<circle cx={lx} cy={by} r="2.5" />
											<text
												class="stage-label"
												x={lx - 8}
												y={ly}
												text-anchor="end"
											>
												{stage}{' '}
											</text>
										</g>
									);
								})}
							<path class="leader" d={`M${tipX + 4} ${tipY}H446`} />
							<circle cx={tipX} cy={tipY} r="3" />
							<g
								class="tag-hit"
								role="button"
								tabIndex={0}
								aria-label={`Highlight ${label.toLowerCase()} layer`}
								aria-pressed={id === active}
								onClick={() => onSelect?.(id)}
								onKeyDown={(event) => {
									if (event.key === 'Enter' || event.key === ' ') {
										event.preventDefault();
										onSelect?.(id);
									}
								}}
							>
								<rect class="tag" x="446" y={tipY - 13} width="34" height="26" />
								<text
									class="tag-num"
									x="463"
									y={tipY}
									dy="0.36em"
									text-anchor="middle"
								>
									{id}{' '}
								</text>
								<text class="tag-label" x="490" y={tipY} dy="0.36em">
									{label}{' '}
								</text>
							</g>
						</g>
					);
				})
				.reverse()}
		</svg>
	);
}
