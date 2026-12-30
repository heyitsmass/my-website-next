import { socials } from '../data/content';
import { ArrowUpRight } from './Icons';

export function Footer() {
	return (
		<footer class="site-footer">
			<div class="container footer-inner">
				<p class="footer-copy">© 2026 Brandon Cannon</p>
				<ul class="footer-links">
					{socials.map((social) => (
						<li key={social.label}>
							<a href={social.href} target="_blank" rel="noopener noreferrer">
								{social.label}
								<ArrowUpRight size={12} />
							</a>
						</li>
					))}
				</ul>
			</div>
		</footer>
	);
}
