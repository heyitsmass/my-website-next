import { revisions } from '../data/content';

export function ProcessSection() {
	return (
		<section id="process" class="section ruled" aria-labelledby="process-title">
			<h2 id="process-title">Process</h2>
			<p class="statement">
				I treat every build like a sheet: frame the real problem, choose the right
				primitive, prove it works, leave evidence.
			</p>
			<ol class="revisions">
				{revisions.map((revision) => (
					<li key={revision.rev}>
						<span class="rev-mark">{revision.rev}</span>
						<h3>{revision.title}</h3>
						<p>{revision.text}</p>
					</li>
				))}
			</ol>
		</section>
	);
}
