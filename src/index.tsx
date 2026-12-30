import { hydrate, prerender as ssr } from 'preact-iso';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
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
				<section class="intro" aria-labelledby="intro-title">
					<div class="container intro-grid">
						<div class="intro-title">
							<h1 id="intro-title">Brandon Cannon</h1>
							<p class="intro-role">Product engineer · Las Vegas, NV</p>
						</div>
						<p class="intro-copy">
							Product engineer in Las Vegas. I design and build complete products,
							from real-time audio engines to developer tools.
						</p>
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
