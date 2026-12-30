import { EMAIL, sections } from '../data/content';
import { SocialLinks } from './SocialLinks';

export function TitleBlock({ active }: { active: number }) {
	const meta = [
		['Open to', 'Roles · Contract'],
		['Work', 'XGen AI, VirtualGuard'],
		['Site', 'Vite + Preact'],
		['Sheet', `0${active + 1} / 0${sections.length}`],
	];

	return (
		<aside class="titleblock" aria-label="Title block">
			<div class="tb-identity">
				<svg class="tb-mark" viewBox="0 0 48 48" aria-hidden="true">
					<circle cx="24" cy="24" r="15" />
					<path d="M24 1v14M24 33v14M1 24h14M33 24h14" />
					<circle class="tb-mark-dot" cx="24" cy="24" r="4" />
				</svg>
				<span class="tb-monogram">BC</span>
				<p class="tb-name">
					Brandon <br />
					Cannon
				</p>
				<p class="tb-role">
					<span>Product Engineer</span>
					<span>Las Vegas, NV</span>
				</p>
			</div>

			<table class="tb-meta">
				<tbody>
					{meta.map(([key, value]) => (
						<tr key={key}>
							<th scope="row">{key}</th>
							<td>{value}</td>
						</tr>
					))}
				</tbody>
			</table>

			<nav class="tb-nav" aria-label="Sections">
				<ol>
					{sections.map((section, index) => (
						<li key={section.id}>
							<a
								href={`#${section.id}`}
								aria-current={index === active ? 'location' : undefined}
							>
								<span class="tb-num">0{index + 1}</span>
								<span>{section.label}</span>
							</a>
						</li>
					))}
				</ol>
			</nav>

			<div class="tb-contact">
				<a class="tb-cta" href={`mailto:${EMAIL}`}>
					Contact
					<svg class="tb-arrow" viewBox="0 0 24 16" aria-hidden="true">
						<path d="M1 8h21M15 2l7 6-7 6" />
					</svg>
				</a>
				<SocialLinks />
			</div>
		</aside>
	);
}
