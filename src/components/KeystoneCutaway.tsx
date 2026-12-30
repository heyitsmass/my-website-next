/*
 * Keystone mechanism drawn in the same isometric projection and leader
 * system as the OpenMixer cutaway: one base plate, four stations and tags.
 */

const COS = 0.866;
const SIN = 0.5;
const OX = 155;
const OY = 24;
const U = 360;
const V = 140;

function project(u: number, v: number) {
	const x = OX + COS * (u - v);
	const y = OY + SIN * (u + v);
	return [Math.round(x * 10) / 10, Math.round(y * 10) / 10] as const;
}

const stations = [
	{ id: '01', label: 'GUARDS', u: 14 },
	{ id: '02', label: 'SCANNER', u: 100 },
	{ id: '03', label: 'LEDGER', u: 186 },
	{ id: '04', label: 'STOP', u: 272 },
];

function StationSymbol({ index, u }: { index: number; u: number }) {
	const x = u + 8;
	if (index === 0) {
		return (
			<>
				{[0, 1, 2].map((row) => (
					<g key={row}>
						<rect x={x + 4} y={42 + row * 14} width="6" height="6" />
						<path d={`M${x + 16} ${45 + row * 14}h${28 - row * 4}`} />
						<circle cx={x + 50} cy={45 + row * 14} r="2" />
					</g>
				))}
			</>
		);
	}
	if (index === 1) {
		return (
			<>
				<rect x={x + 5} y="30" width="46" height="54" />
				<path d={`M${x + 10} 41h18M${x + 10} 51h28M${x + 10} 61h12`} />
				<circle cx={x + 34} cy="62" r="11" />
				<path d={`M${x + 34} 47v30M${x + 19} 62h30`} />
			</>
		);
	}
	if (index === 2) {
		return (
			<>
				<rect x={x + 5} y="30" width="46" height="54" />
				{[41, 51, 61, 71].map((y, row) => (
					<g key={y}>
						<path d={`M${x + 10} ${y}h3`} />
						<path d={`M${x + 19} ${y}h${24 - row * 5}`} />
						{row === 0 ? (
							<path
								d={`M${x + 14} ${y - 2}l2 2 3-4M${x + 40} ${y - 2}l2 2 3-4`}
							/>
						) : (
							<circle cx={x + 42} cy={y} r="2.5" />
						)}
					</g>
				))}
			</>
		);
	}
	return (
		<>
			<path d={`M${x + 12} 30v54M${x + 46} 30v54`} />
			<path d={`M${x + 8} 36h44M${x + 8} 78h44`} />
			<path d={`M${x + 14} 56h32`} />
			<rect x={x + 40} y="48" width="8" height="16" fill="var(--color-revision)" stroke="none" />
			<path
				class="dashed gate-open"
				d={`M${x + 14} 56L${x + 44} 36`}
			/>
			<circle cx={x + 14} cy="56" r="3" />
			<path class="gate-arrow" d={`M${x + 44} 32l6-4-2 7`} />
		</>
	);
}

export function KeystoneCutaway() {
	const [x0, y0] = project(0, 0);
	const [x1, y1] = project(U, 0);
	const [x2, y2] = project(U, V);
	const [x3, y3] = project(0, V);
	const flowPath = stations
		.map((station, index) => {
			const [fx, fy] = project(station.u + 37, 124);
			return `${index === 0 ? 'M' : 'L'}${fx} ${fy}`;
		})
		.join(' ');

	return (
		<svg
			class="keystone-cutaway"
			viewBox="0 0 660 320"
			role="img"
			aria-label="Keystone loop cutaway: four linked stations on one plate — session guards, slop scanner, ledger file, and stop hook."
		>
			{/* Base plate in the same plane projection as the OpenMixer drawing. */}
			<g transform={`matrix(${COS} ${SIN} ${-COS} ${SIN} ${OX} ${OY})`}>
				<rect class="plate" x="0" y="0" width={U} height={V} />
				<path
					d={`M0 35H${U}M0 70H${U}M0 105H${U}M90 0V${V}M180 0V${V}M270 0V${V}`}
					opacity="0.25"
				/>
				{stations.map((station, index) => (
					<g
						key={station.id}
						class="station"
						data-station={index}
						style={`--i:${index}`}
					>
						<rect
							x={station.u}
							y="22"
							width="74"
							height="96"
							fill="var(--color-film-lift)"
						/>
						<StationSymbol index={index} u={station.u} />
						{index < stations.length - 1 && (
							<path
								class="dashed"
								d={`M${station.u + 74} 70h12m-4-4 4 4-4 4`}
							/>
						)}
					</g>
				))}
			</g>

			{/* Plate outline, registration mark, and travelling loop trace. */}
			<path d={`M${x0} ${y0}L${x1} ${y1}L${x2} ${y2}L${x3} ${y3}Z`} />
			<path class="keystone-flow" d={flowPath} pathLength="100" />
			<path
				class="leader"
				d={`M${x0} ${y0}v-10M${x1} ${y1}v-10M${x2} ${y2}v10M${x3} ${y3}v10`}
			/>
			<path d="M552 28v24M540 40h24" opacity="0.55" />
			<circle cx="552" cy="40" r="6" opacity="0.55" />

			{stations.map((station) => {
				const [tipX, tipY] = project(station.u + 74, 70);
				const tagY = tipY - 13;
				return (
					<g key={station.id}>
						<path class="leader" d={`M${tipX + 4} ${tipY}H486`} />
						<circle cx={tipX} cy={tipY} r="3" />
						<rect class="tag" x="486" y={tagY} width="34" height="26" />
						<text
							class="tag-num"
							x="503"
							y={tagY + 13}
							dy="0.36em"
							text-anchor="middle"
						>
							{station.id}
						</text>
						<text class="tag-label" x="530" y={tagY + 13} dy="0.36em">
							{station.label}{' '}
						</text>
					</g>
				);
			})}
		</svg>
	);
}
