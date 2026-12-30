import { EMAIL, sections } from '../data/content';
import { BrandMark } from './Icons';

export function Header() {
	return (
		<header class="site-header">
			<div class="container header-inner">
				<a class="brand" href="/">
					<BrandMark />
					<span>Brandon Cannon</span>
				</a>
				<nav class="site-nav" aria-label="Primary">
					{sections.map((section) => (
						<a key={section.id} class="nav-section" href={`#${section.id}`}>
							{section.label}
						</a>
					))}
					<a class="contact-link" href={`mailto:${EMAIL}`}>
						Contact
					</a>
				</nav>
			</div>
		</header>
	);
}
