import { callouts } from '../data/content';
import { ArrowUpRight, AutomixIcon, DecksIcon, StemsIcon, WaveIcon } from './Icons';

const featureIcons = [WaveIcon, StemsIcon, AutomixIcon, DecksIcon];

export function OpenMixerSection() {
	return (
		<section id="openmixer" class="case" aria-labelledby="openmixer-title">
			<div class="case-grid">
				<aside class="case-aside" aria-label="OpenMixer project details">
					<h2 id="openmixer-title">OpenMixer</h2>
					<dl class="case-facts">
						<div>
							<dt>State</dt>
							<dd>Pre-release alpha</dd>
						</div>
						<div>
							<dt>License</dt>
							<dd>AGPLv3</dd>
						</div>
						<div>
							<dt>Platforms</dt>
							<dd>Linux first; Windows and macOS not yet hand-verified</dd>
						</div>
					</dl>
					<div class="case-links">
						<a class="text-link" href="https://openmixer.dev">
							openmixer.dev
							<ArrowUpRight size={12} />
						</a>
						<a
							class="text-link"
							href="https://github.com/massive-development/openmixer"
						>
							View source
							<ArrowUpRight size={12} />
						</a>
					</div>
				</aside>

				<div class="case-main">
					<figure class="work-plate">
						<div class="media-frame">
							<img
								src="/images/work/openmixer.png"
								alt="OpenMixer app interface showing two decks with waveforms, stem controls for drums, bass, vocals and other, and a track library."
								width="1600"
								height="960"
								decoding="async"
								fetchpriority="high"
							/>
						</div>
						<figcaption>
							OpenMixer interface, screenshot from the project repository.
						</figcaption>
					</figure>

					<p class="case-lead">
						An open-source DJ app for Linux, Windows, and macOS: four decks, live
						stem separation, an automix planner, and a real-time Rust audio engine.
						Linux is primary; Windows and macOS packages are not yet hand-verified.
					</p>

					<ul class="feature-list">
						{callouts.map((callout, index) => {
							const Icon = featureIcons[index] ?? WaveIcon;
							return (
								<li key={callout.id}>
									<div class="feature-head">
										<span class="feature-icon" aria-hidden="true">
											<Icon />
										</span>
										<h3>{callout.title}</h3>
									</div>
									<p>{callout.detail}</p>
								</li>
							);
						})}
					</ul>
				</div>
			</div>
		</section>
	);
}
