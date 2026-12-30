import { sections } from '../data/content';

export function SheetIndex({ active }: { active: number }) {
	return (
		<nav class="sheet-index" aria-label="Sheet index">
			<ol>
				{sections.map((section, index) => (
					<li key={section.id}>
						<a
							href={`#${section.id}`}
							aria-current={index === active ? 'location' : undefined}
						>
							<span class="si-num">0{index + 1}</span>
							<span class="si-long">{section.label}</span>
							<span class="si-short">{section.short}</span>
						</a>
					</li>
				))}
			</ol>
		</nav>
	);
}
