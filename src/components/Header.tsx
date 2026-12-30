import { useEffect, useRef, useState } from 'preact/hooks';
import { EMAIL, sections } from '../data/content';

const FONT_STORAGE_KEY = 'font-preference';

export function Header() {
	const [dyslexic, setDyslexic] = useState(false);
	const headerRef = useRef<HTMLElement>(null);

	useEffect(() => {
		const header = headerRef.current;
		if (!header) return;
		const syncHeight = () => {
			document.documentElement.style.setProperty(
				'--header-height',
				`${header.getBoundingClientRect().height}px`,
			);
		};
		syncHeight();
		const observer = new ResizeObserver(syncHeight);
		observer.observe(header);
		return () => observer.disconnect();
	}, []);

	useEffect(() => {
		let stored: string | null = null;
		try {
			stored = window.localStorage.getItem(FONT_STORAGE_KEY);
		} catch {
			// Storage can be unavailable in private browsing or restricted contexts.
		}
		const active =
			document.documentElement.dataset.font === 'dyslexic' || stored === 'dyslexic';
		if (active) {
			document.documentElement.dataset.font = 'dyslexic';
			setDyslexic(true);
		}
	}, []);

	const toggleDyslexicFont = () => {
		setDyslexic((current) => {
			const next = !current;
			if (next) {
				document.documentElement.dataset.font = 'dyslexic';
			} else {
				delete document.documentElement.dataset.font;
			}
			try {
				window.localStorage.setItem(
					FONT_STORAGE_KEY,
					next ? 'dyslexic' : 'default',
				);
			} catch {
				// Preference still applies for this page view when storage is blocked.
			}
			return next;
		});
	};

	return (
		<header ref={headerRef} class="site-header">
			<div class="container header-inner">
				<a class="brand" href="/">
					<img
						class="brand-mark"
						src="/images/brand-mark.svg"
						alt=""
						width="18"
						height="22"
						aria-hidden="true"
					/>
					<span>Brandon Cannon</span>
				</a>
				<nav class="site-nav" aria-label="Primary">
					{sections.map((section) => (
						<a key={section.id} class="nav-section" href={`#${section.id}`}>
							{section.label}
						</a>
					))}
					<button
						class="font-toggle"
						type="button"
						role="switch"
						aria-checked={dyslexic ? 'true' : 'false'}
						aria-label="Dyslexic friendly fonts"
						title="Toggle dyslexic friendly fonts"
						onClick={toggleDyslexicFont}
					>
						<span class="toggle-track" aria-hidden="true">
							<span class="toggle-thumb" />
						</span>
						<span class="toggle-text-full" aria-hidden="true">
							Dyslexic friendly
						</span>
						<span class="toggle-text-short" aria-hidden="true">
							Aa
						</span>
					</button>
					<a class="contact-link" href={`mailto:${EMAIL}`}>
						Contact
					</a>
					<span class="sr-only" role="status" aria-live="polite">
						{dyslexic ? 'Dyslexic friendly fonts on' : 'Dyslexic friendly fonts off'}
					</span>
				</nav>
			</div>
		</header>
	);
}
