import { socials } from '../data/content';

export function SocialLinks() {
	return (
		<ul class="socials">
			{socials.map((social) => (
				<li key={social.label}>
					<a href={social.href} target="_blank" rel="noopener noreferrer">
						{social.label}
					</a>
				</li>
			))}
		</ul>
	);
}
