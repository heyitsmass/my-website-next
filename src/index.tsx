import { hydrate, prerender as ssr } from 'preact-iso';
import { Brands } from './components/Brands';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Nav } from './components/Nav';
import { Work } from './components/Work';
import { useReveal } from './hooks/useReveal';
import './styles.css';

export function App() {
	useReveal();
	const maintenanceMode = import.meta.env.VITE_MAINTENANCE_MODE !== 'false';

	if (maintenanceMode) {
		return (
			<main
				id="main"
				class="min-h-screen bg-cream text-ink flex items-center justify-center p-4"
			>
				<div class="text-center max-w-md">
					<h1 class="text-2xl font-bold mb-4">Maintenance</h1>
					<p class="text-ink/80">This site is currently under maintenance. Check back soon.</p>
				</div>
			</main>
		);
	}

	return (
		<div class="min-h-screen bg-cream text-ink">
			<Nav />
			<main>
				<Hero />
				<Brands />
				<Work />
				<Contact />
			</main>
			<Footer />
		</div>
	);
}

if (typeof window !== 'undefined') {
	// Reveal-hiding CSS is gated on this class; add it only once the bundle that
	// can un-hide sections is actually running, so a failed load never blanks content.
	document.documentElement.classList.add('js');
	hydrate(<App />, document.getElementById('app')!);
}

export async function prerender() {
	return await ssr(<App />);
}
