import { hydrate, prerender as ssr } from 'preact-iso';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ArrowRight } from './components/Icons';
import { KeystoneSection } from './components/KeystoneSection';
import { OpenMixerSection } from './components/OpenMixerSection';
import './styles.css';

export function App() {
	return (
		<>
			<a class="skip-link" href="#main">
				Skip to content
			</a>
			<Header />
			<main id="main" tabIndex={-1}>
				<section class="hero" aria-labelledby="hero-title">
					<div class="container hero-inner">
						<h1 id="hero-title">Brandon Cannon</h1>
						<p class="hero-lead">
							Product engineer in Las Vegas. I design and build complete products,
							from real-time audio engines to developer tools.
						</p>
						<div class="hero-actions">
							<a class="hero-link" href="#openmixer">
								OpenMixer
								<ArrowRight />
							</a>
							<a class="hero-link" href="#keystone">
								Keystone
								<ArrowRight />
							</a>
						</div>
					</div>
				</section>
				<div class="container page">
					<OpenMixerSection />
					<KeystoneSection />
				</div>
			</main>
			<Footer />
		</>
	);
}

if (typeof window !== 'undefined') {
	hydrate(<App />, document.getElementById('app')!);
}

export async function prerender() {
	return await ssr(<App />);
}
