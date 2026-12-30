import { EMAIL, sections } from '../data/content';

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
						</a>
					</li>
				))}
				<li>
					<a class="si-contact" href={`mailto:${EMAIL}`}>
						<span class="si-num">03</span>
						<span class="si-long">Contact</span>
					</a>
				</li>
			</ol>
		</nav>
	);
}
