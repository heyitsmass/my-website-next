import { callouts } from '../data/content';
import { ArrowUpRight } from './Icons';

export function OpenMixerSection() {
	return (
		<section id="openmixer" class="project" aria-labelledby="openmixer-title">
			<div class="project-head">
				<h2 id="openmixer-title">OpenMixer</h2>
				<div class="project-actions">
					<a class="button-ghost" href="https://openmixer.dev">
						openmixer.dev
						<ArrowUpRight />
					</a>
					<a
						class="text-link"
						href="https://github.com/massive-development/openmixer"
					>
						View source
						<ArrowUpRight />
					</a>
				</div>
			</div>

			<figure class="project-media">
				<div class="media-frame">
					<img
						src="/images/plates/openmixer.png"
						alt="Concept render of a dark four-deck DJ controller with subtle amber accent lighting."
						width="1248"
						height="832"
						decoding="async"
						fetchpriority="high"
					/>
				</div>
				<figcaption>Concept render — not a product screenshot.</figcaption>
			</figure>

			<div class="project-body">
				<div class="project-copy">
					<p class="lead">
						An open-source DJ app for Linux, Windows, and macOS: four decks, live
						stem separation, an automix planner, and a real-time Rust audio engine.
						Linux is primary; Windows and macOS packages are not yet hand-verified.
					</p>
					<p class="project-meta">
						Pre-release alpha <span aria-hidden="true">·</span> AGPLv3{' '}
						<span aria-hidden="true">·</span> Hardware verification pending
					</p>
				</div>
				<div class="project-detail">
					<ul class="feature-list">
						{callouts.map((callout) => (
							<li key={callout.id}>
								<h3>{callout.title}</h3>
								<p>{callout.detail}</p>
							</li>
						))}
					</ul>
				</div>
			</div>
		</section>
	);
}
