import { useState } from 'preact/hooks';
import { callouts } from '../data/content';
import { Cutaway } from './Cutaway';

export function OpenMixerSection() {
	const [active, setActive] = useState(callouts[0].id);

	return (
		<section id="openmixer" class="section hero" aria-labelledby="openmixer-title">
			<header class="hero-head">
				<div class="hero-title">
					<h1 id="openmixer-title">OpenMixer</h1>
					<div class="dimension">
						<span>Linux first · Win · macOS</span>
					</div>
				</div>
				<p class="dwg-ref">DWG 01</p>
			</header>

			<div class="hero-grid">
				<div class="hero-intro">
					<p class="lead">
						An open-source DJ app for Linux, Windows, and macOS: four decks, live
						stem separation, an automix planner, and a real-time Rust audio engine.
						Linux is primary; Windows and macOS packages are not yet hand-verified.
					</p>
					<p class="status-line">
						Pre-release alpha · AGPLv3 · Hardware verification pending
					</p>
					<p class="actions">
						<a class="btn btn-primary" href="https://openmixer.dev">
							OpenMixer.dev
						</a>{' '}
						<a class="btn" href="https://github.com/massive-development/openmixer">
							View source
						</a>
					</p>
				</div>

				<figure class="hero-figure">
					<div class="plate-stage">
						<img
							class="figure-plate"
							src="/images/plates/openmixer.png"
							alt=""
							width="1248"
							height="832"
							aria-hidden="true"
							decoding="async"
							fetchpriority="low"
						/>
						<Cutaway active={active} onSelect={setActive} />
					</div>
				</figure>

				<div class="hero-callouts">
					<ul class="callouts">
						{callouts.map((callout) => (
							<li key={callout.id}>
								<button
									type="button"
									aria-pressed={callout.id === active}
									aria-controls="callout-detail"
									onClick={() => setActive(callout.id)}
									onFocus={() => setActive(callout.id)}
								>
									<span class="callout-num">{callout.id}</span>{' '}
									<span>{callout.title}</span>
								</button>
							</li>
						))}
					</ul>
					{/* All four stay in the DOM so the markdown build carries every fact. */}
					<div id="callout-detail" class="callout-detail" aria-live="polite">
						{callouts.map((callout) => (
							<div key={callout.id} hidden={callout.id !== active}>
								<h2>
									{callout.id} {callout.title}
								</h2>
								<p>{callout.detail}</p>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
