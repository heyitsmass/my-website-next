import { EMAIL } from '../data/content';
import { SocialLinks } from './SocialLinks';

export function ContactSection() {
	return (
		<section id="contact" class="section ruled" aria-labelledby="contact-title">
			<h2 id="contact-title">Let's talk</h2>
			<p class="email">
				<a href={`mailto:${EMAIL}`}>{EMAIL}</a>
			</p>
			<p class="lead">
				Las Vegas, NV — available for product engineering roles and select contract work.
			</p>
			<SocialLinks />
		</section>
	);
}
