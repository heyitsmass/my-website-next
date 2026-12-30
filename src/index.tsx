import { hydrate, prerender as ssr } from 'preact-iso';
import { ContactSection } from './components/ContactSection';
import { KeystoneSection } from './components/KeystoneSection';
import { OpenMixerSection } from './components/OpenMixerSection';
import { ProcessSection } from './components/ProcessSection';
import { RangeSection } from './components/RangeSection';
import { SheetIndex } from './components/SheetIndex';
import { TitleBlock } from './components/TitleBlock';
import { sections } from './data/content';
import { useActiveSection } from './hooks/useActiveSection';
import './styles.css';

const sectionIds = sections.map((section) => section.id);

export function App() {
	const active = useActiveSection(sectionIds);

	return (
		<>
			<a class="skip-link" href="#main">
				Skip to content
			</a>
			<TitleBlock active={active} />
			<div class="sheet">
				<main id="main" tabIndex={-1}>
					<p class="sr-only">
						Brandon Cannon — Product Engineer, Las Vegas, NV.
					</p>
					<div class="sheet-inner">
						<OpenMixerSection />
						<KeystoneSection />
						<RangeSection />
						<ProcessSection />
						<ContactSection />
					</div>
				</main>
				<footer>
					<p>© 2026 Brandon Cannon · Built with Vite, Preact, Tailwind v4</p>
				</footer>
			</div>
			<SheetIndex active={active} />
		</>
	);
}

if (typeof window !== 'undefined') {
	hydrate(<App />, document.getElementById('app')!);
}

export async function prerender() {
	return await ssr(<App />);
}
